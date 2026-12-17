import { NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { siteConfig } from "@/lib/config";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE_RE = /^[6-9]\d{9}$/;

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

  let webhook: string | undefined;
  try {
    const { env } = await getCloudflareContext({ async: true });
    webhook = (env as { CONTACT_WEBHOOK_URL?: string }).CONTACT_WEBHOOK_URL;
  } catch {
    webhook = process.env.CONTACT_WEBHOOK_URL;
  }

  if (!webhook) {
    return NextResponse.json(
      {
        error: `Enquiry delivery is not configured yet. Please email ${siteConfig.email} directly.`,
      },
      { status: 503 }
    );
  }

  const payload = {
    source: "teachmemarketing.live",
    submittedAt: new Date().toISOString(),
    fullName,
    email,
    mobile,
    course,
    message,
  };

  try {
    const upstream = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!upstream.ok) {
      return NextResponse.json(
        {
          error: `Enquiry could not be delivered. Please email ${siteConfig.email} directly.`,
        },
        { status: 502 }
      );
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
