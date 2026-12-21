import { NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { siteConfig } from "@/lib/config";
import { getResendFromAddress, sendResendEmail } from "@/lib/resend";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE_RE = /^[6-9]\d{9}$/;

async function getEnvVar(name: string) {
  try {
    const { env } = await getCloudflareContext({ async: true });
    const value = (env as Record<string, string | undefined>)[name];
    if (value) return value;
  } catch {
    // Local Next.js / non-Cloudflare runtime
  }
  return process.env[name];
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot — silently accept spam without forwarding
  if (body.company) {
    return NextResponse.json({ message: "Thank you. Your enquiry has been sent." });
  }

  const fullName = String(body.fullName || "").trim();
  const email = String(body.email || "").trim();
  const mobile = String(body.mobile || "").replace(/\s+/g, "");
  const course = String(body.course || "").trim();
  const message = String(body.message || "").trim();

  if (fullName.length < 2) {
    return NextResponse.json({ error: "Full name is required." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Valid email is required." }, { status: 400 });
  }
  if (!MOBILE_RE.test(mobile)) {
    return NextResponse.json({ error: "Valid mobile number is required." }, { status: 400 });
  }
  if (!course) {
    return NextResponse.json({ error: "Course selection is required." }, { status: 400 });
  }
  if (message.length < 10) {
    return NextResponse.json({ error: "Message is too short." }, { status: 400 });
  }

  const resendKey = await getEnvVar("RESEND_API_KEY");
  const webhook = await getEnvVar("CONTACT_WEBHOOK_URL");

  if (!resendKey && !webhook) {
    return NextResponse.json(
      {
        error: `Enquiry delivery is not configured yet. Please email ${siteConfig.email} directly.`,
      },
      { status: 503 }
    );
  }

  try {
    if (resendKey) {
      // Ensure sendResendEmail can read the key in Workers runtime
      process.env.RESEND_API_KEY = resendKey;
      const fromEnv = await getEnvVar("RESEND_FROM_EMAIL");
      if (fromEnv) process.env.RESEND_FROM_EMAIL = fromEnv;

      await sendResendEmail({
        to: siteConfig.email,
        replyTo: email,
        from: getResendFromAddress(),
        subject: `New enquiry: ${course} — ${fullName}`,
        html: `
          <h2>New course enquiry</h2>
          <p><strong>Name:</strong> ${fullName}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Mobile:</strong> ${mobile}</p>
          <p><strong>Course:</strong> ${course}</p>
          <p><strong>Message:</strong></p>
          <p>${message.replace(/\n/g, "<br />")}</p>
        `,
      });
    } else if (webhook) {
      const upstream = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "teachmemarketing.live",
          submittedAt: new Date().toISOString(),
          fullName,
          email,
          mobile,
          course,
          message,
        }),
      });

      if (!upstream.ok) {
        throw new Error("Webhook delivery failed");
      }
    }
  } catch {
    return NextResponse.json(
      {
        error: `Enquiry could not be delivered. Please email ${siteConfig.email} directly.`,
      },
      { status: 502 }
    );
  }

  return NextResponse.json({ message: "Thank you. Your enquiry has been sent." });
}
