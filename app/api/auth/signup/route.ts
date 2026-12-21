import { NextResponse } from "next/server";
import { getEnvVar } from "@/lib/env";
import { sendResendEmail } from "@/lib/resend";
import { createAdminClient } from "@/lib/supabase/admin";
import { siteConfig } from "@/lib/config";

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
  const password = String(body.password || "");
  const acceptedTerms = Boolean(body.acceptedTerms);
  const marketingOptIn = Boolean(body.marketingOptIn);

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
  if (password.length < 8) {
    return NextResponse.json(
      { error: "Password must be at least 8 characters." },
      { status: 400 }
    );
  }
  if (!acceptedTerms) {
    return NextResponse.json(
      { error: "Please accept the Terms of Service and Privacy Policy." },
      { status: 400 }
    );
  }

  try {
    const existingId = await findUserIdByEmail(email);
    if (existingId) {
      return NextResponse.json(
        { error: "An account with this email already exists. Please log in." },
        { status: 409 }
      );
    }

    const admin = await createAdminClient();
    const { data, error } = await admin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: {
        full_name: fullName,
        mobile,
        marketing_opt_in: marketingOptIn,
      },
    });

    if (error || !data.user) {
      console.error("signup createUser failed", error);
      return NextResponse.json(
        { error: error?.message || "Could not create your account." },
        { status: 500 }
      );
    }

    await admin.from("profiles").upsert({
      id: data.user.id,
      full_name: fullName,
      mobile,
    });

    try {
      const resendKey = await getEnvVar("RESEND_API_KEY");
      if (resendKey) {
        process.env.RESEND_API_KEY = resendKey;
        const fromEnv = await getEnvVar("RESEND_FROM_EMAIL");
        if (fromEnv) process.env.RESEND_FROM_EMAIL = fromEnv;

        await sendResendEmail({
          to: email,
          subject: `Welcome to ${siteConfig.brand}`,
          html: `
            <h2>Welcome, ${fullName}!</h2>
            <p>Your student account is ready. Complete payment to unlock the course dashboard.</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><a href="https://teachmemarketing.live/checkout/">Continue to checkout</a></p>
          `,
        });
      }
    } catch (emailError) {
      console.error("signup welcome email failed", emailError);
    }

    return NextResponse.json({
      ok: true,
      email,
      fullName,
      mobile,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Signup failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
