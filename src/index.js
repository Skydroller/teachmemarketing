/**
 * Teach Me Marketing — Cloudflare Worker
 * Serves static HTML assets and handles contact form submissions.
 *
 * Optional secret: CONTACT_WEBHOOK_URL
 * When set, POSTs enquiry JSON to that URL (e.g. Zapier / Make / custom endpoint).
 * Without it, the API returns an error — never a fake success.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE_RE = /^[6-9]\d{9}$/;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
  });
}

async function handleContact(request, env) {
  if (request.method !== "POST") {
    return json({ error: "Method not allowed." }, 405);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid request body." }, 400);
  }

  // Honeypot — silently accept spam without forwarding
  if (body.company) {
    return json({ message: "Thank you. Your enquiry has been sent." });
  }

  const fullName = String(body.fullName || "").trim();
  const email = String(body.email || "").trim();
  const mobile = String(body.mobile || "").replace(/\s+/g, "");
  const course = String(body.course || "").trim();
  const message = String(body.message || "").trim();

  if (fullName.length < 2) return json({ error: "Full name is required." }, 400);
  if (!EMAIL_RE.test(email)) return json({ error: "Valid email is required." }, 400);
  if (!MOBILE_RE.test(mobile)) return json({ error: "Valid mobile number is required." }, 400);
  if (!course) return json({ error: "Course selection is required." }, 400);
  if (message.length < 10) return json({ error: "Message is too short." }, 400);

  const webhook = env.CONTACT_WEBHOOK_URL;
  if (!webhook) {
    return json(
      {
        error:
          "Enquiry delivery is not configured yet. Please email hello@teachmemarketing.live directly.",
      },
      503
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
      return json(
        {
          error:
            "Enquiry could not be delivered. Please email hello@teachmemarketing.live directly.",
        },
        502
      );
    }
  } catch {
    return json(
      {
        error:
          "Enquiry could not be delivered. Please email hello@teachmemarketing.live directly.",
      },
      502
    );
  }

  return json({ message: "Thank you. Your enquiry has been sent." });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/contact") {
      return handleContact(request, env);
    }

    return env.ASSETS.fetch(request);
  },
};
