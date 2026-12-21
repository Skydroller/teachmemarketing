import { siteConfig } from "@/lib/config";

type SendEmailInput = {
  to: string | string[];
  subject: string;
  html: string;
  replyTo?: string;
  from?: string;
};

function getResendKey() {
  return process.env.RESEND_API_KEY || "";
}

export function getResendFromAddress() {
  return (
    process.env.RESEND_FROM_EMAIL ||
    `Teach Me Marketing <${siteConfig.email}>`
  );
}

export async function sendResendEmail(input: SendEmailInput) {
  const apiKey = getResendKey();
  if (!apiKey) {
    throw new Error("Missing RESEND_API_KEY");
  }

  const from = input.from || getResendFromAddress();
  const to = Array.isArray(input.to) ? input.to : [input.to];

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to,
      subject: input.subject,
      html: input.html,
      reply_to: input.replyTo,
    }),
  });

  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(
      typeof body?.message === "string" ? body.message : `Resend failed (${res.status})`
    );
  }

  return body as { id?: string };
}
