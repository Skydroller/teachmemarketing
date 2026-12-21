import { NextResponse } from "next/server";
import { siteConfig } from "@/lib/config";
import { getEnvVar } from "@/lib/env";
import { createRazorpayOrder, generatePassword, getRazorpayCredentials } from "@/lib/razorpay";
import { createAdminClient } from "@/lib/supabase/admin";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE_RE = /^[6-9]\d{9}$/;

async function findUserIdByEmail(email: string) {
  const url = await getEnvVar("NEXT_PUBLIC_SUPABASE_URL");
  const serviceKey = await getEnvVar("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !serviceKey) return null;

  const res = await fetch(
    `${url}/auth/v1/admin/users?page=1&per_page=1&email=${encodeURIComponent(email)}`,
    {
      headers: {
        Authorization: `Bearer ${serviceKey}`,
        apikey: serviceKey,
      },
    }
  );
  if (!res.ok) return null;
  const body = (await res.json()) as { users?: Array<{ id: string; email?: string }> };
  return body.users?.find((u) => u.email?.toLowerCase() === email)?.id || null;
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const fullName = String(body.fullName || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  const mobile = String(body.mobile || "").replace(/\s+/g, "");

  if (fullName.length < 2) {
    return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (!MOBILE_RE.test(mobile)) {
    return NextResponse.json(
      { error: "Enter a valid 10-digit Indian mobile number." },
      { status: 400 }
    );
  }

  const course = siteConfig.course;
  const amountInr = course.price;
  const receipt = `tmm_${Date.now().toString(36)}`;

  try {
    const admin = await createAdminClient();
    let userId = await findUserIdByEmail(email);
    let password: string | null = null;
    let isNewAccount = false;

    if (!userId) {
      password = generatePassword();
      const { data: created, error: createError } = await admin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        user_metadata: {
          full_name: fullName,
          mobile,
          pending_checkout_password: password,
        },
      });
      if (createError || !created.user) {
        console.error("createUser failed", createError);
        return NextResponse.json(
          { error: "Could not prepare your account. Please try again." },
          { status: 500 }
        );
      }
      userId = created.user.id;
      isNewAccount = true;
    } else {
      await admin.auth.admin.updateUserById(userId, {
        email_confirm: true,
        user_metadata: {
          full_name: fullName,
          mobile,
        },
      });
      await admin.from("profiles").upsert({
        id: userId,
        full_name: fullName,
        mobile,
      });
    }

    // Ensure course catalog row exists (works with current Supabase without extra migration)
    await admin.from("courses").upsert(
      {
        id: course.id,
        name: course.name,
        description: course.description,
        price_inr: course.price,
        duration_label: course.duration,
        is_active: true,
      },
      { onConflict: "id" }
    );

    const { keyId } = await getRazorpayCredentials();
    const order = await createRazorpayOrder({
      amountInr,
      receipt,
      notes: {
        course_id: course.id,
        customer_name: fullName,
        customer_email: email,
        customer_mobile: mobile,
        user_id: userId,
      },
    });

    const { error: insertError } = await admin.from("purchases").insert({
      user_id: userId,
      course_id: course.id,
      amount_inr: amountInr,
      currency: "INR",
      status: "created",
      razorpay_order_id: order.id,
    });

    if (insertError) {
      console.error("purchase insert failed", insertError);
      return NextResponse.json(
        { error: "Could not start checkout. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      keyId,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      courseName: course.name,
      isNewAccount,
      customer: { fullName, email, mobile },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Checkout failed.";
    const missingKeys = /razorpay keys|not configured/i.test(message);
    return NextResponse.json(
      {
        error: missingKeys
          ? "Payments are not configured yet. Add Razorpay keys to continue."
          : message,
      },
      { status: missingKeys ? 503 : 500 }
    );
  }
}
