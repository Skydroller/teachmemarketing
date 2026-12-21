import { NextResponse } from "next/server";
import { siteConfig } from "@/lib/config";
import { getEnvVar } from "@/lib/env";
import { verifyRazorpaySignature } from "@/lib/razorpay";
import { sendResendEmail } from "@/lib/resend";
import { createAdminClient } from "@/lib/supabase/admin";

type PurchaseRow = {
  id: string;
  course_id: string;
  amount_inr: number;
  status: string;
  user_id: string;
};

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const orderId = String(body.razorpay_order_id || "").trim();
  const paymentId = String(body.razorpay_payment_id || "").trim();
  const signature = String(body.razorpay_signature || "").trim();

  if (!orderId || !paymentId || !signature) {
    return NextResponse.json({ error: "Missing payment confirmation." }, { status: 400 });
  }

  const valid = await verifyRazorpaySignature({ orderId, paymentId, signature });
  if (!valid) {
    return NextResponse.json({ error: "Payment verification failed." }, { status: 400 });
  }

  const admin = await createAdminClient();
  const { data: purchase, error: purchaseError } = await admin
    .from("purchases")
    .select("id, course_id, amount_inr, status, user_id")
    .eq("razorpay_order_id", orderId)
    .maybeSingle();

  if (purchaseError || !purchase) {
    return NextResponse.json({ error: "Order not found." }, { status: 404 });
  }

  const row = purchase as PurchaseRow;
  const alreadyPaid = row.status === "paid";
  const userId = row.user_id;

  const { data: authData, error: userError } = await admin.auth.admin.getUserById(userId);
  if (userError || !authData.user?.email) {
    return NextResponse.json({ error: "Student account not found for this order." }, { status: 404 });
  }

  const email = authData.user.email.toLowerCase();
  const fullName =
    (authData.user.user_metadata?.full_name as string | undefined) || "Student";
  const password =
    (authData.user.user_metadata?.pending_checkout_password as string | undefined) || null;
  const isNewAccount = Boolean(password);

  if (!alreadyPaid) {
    const { error: markPaidError } = await admin
      .from("purchases")
      .update({
        status: "paid",
        razorpay_payment_id: paymentId,
        razorpay_signature: signature,
        paid_at: new Date().toISOString(),
      })
      .eq("id", row.id);

    if (markPaidError) {
      console.error("mark paid failed", markPaidError);
      return NextResponse.json({ error: "Could not finalize purchase." }, { status: 500 });
    }

    const courseId = row.course_id || siteConfig.course.id;
    const { error: grantError } = await admin.rpc("grant_course_access", {
      p_user_id: userId,
      p_course_id: courseId,
      p_purchase_id: row.id,
    });

    if (grantError) {
      const ends = new Date();
      ends.setFullYear(ends.getFullYear() + siteConfig.accessYears);
      const { error: upsertError } = await admin.from("enrollments").upsert(
        {
          user_id: userId,
          course_id: courseId,
          purchase_id: row.id,
          access_starts_at: new Date().toISOString(),
          access_ends_at: ends.toISOString(),
        },
        { onConflict: "user_id,course_id" }
      );
      if (upsertError) {
        console.error("enrollment failed", grantError, upsertError);
        return NextResponse.json(
          { error: "Payment received, but access grant failed. Contact support." },
          { status: 500 }
        );
      }
    }

    // Clear one-time password from metadata after successful payment
    if (password) {
      const meta = { ...(authData.user.user_metadata || {}) };
      delete meta.pending_checkout_password;
      await admin.auth.admin.updateUserById(userId, { user_metadata: meta });
    }
  }

  if (password) {
    try {
      const resendKey = await getEnvVar("RESEND_API_KEY");
      if (resendKey) {
        process.env.RESEND_API_KEY = resendKey;
        const fromEnv = await getEnvVar("RESEND_FROM_EMAIL");
        if (fromEnv) process.env.RESEND_FROM_EMAIL = fromEnv;

        await sendResendEmail({
          to: email,
          subject: `Your ${siteConfig.brand} login is ready`,
          html: `
            <h2>Welcome to ${siteConfig.brand}</h2>
            <p>Hi ${fullName},</p>
            <p>Your payment was successful. Your student login is ready:</p>
            <p><strong>Email:</strong> ${email}<br/>
            <strong>Password:</strong> ${password}</p>
            <p>Sign in at <a href="https://teachmemarketing.live/login/">teachmemarketing.live/login</a> and open your dashboard.</p>
            <p>Course: ${siteConfig.course.name}</p>
          `,
        });
      }
    } catch (emailError) {
      console.error("welcome email failed", emailError);
    }
  }

  return NextResponse.json({
    ok: true,
    email,
    password,
    isNewAccount,
    courseId: row.course_id || siteConfig.course.id,
    alreadyPaid,
  });
}
