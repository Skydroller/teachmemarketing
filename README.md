# Teach Me Marketing

Next.js (App Router) website for **Teach Me Marketing**, deployed on **Cloudflare Workers** via OpenNext.

## Pages

| URL | Page |
| --- | --- |
| `/` | Home |
| `/about-us/` | About Us |
| `/courses/` | Courses & Pricing |
| `/contact-us/` | Contact Us |
| `/terms-and-conditions/` | Terms & Conditions |
| `/privacy-policy/` | Privacy Policy |
| `/refund-cancellation-policy/` | Refund & Cancellation |
| `/delivery-policy/` | Course Access & Delivery |
| `/payment-information/` | Payment Information |

## Edit prices & contact placeholders

Update a single file:

```
lib/config.ts
```

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Cloudflare Workers

### Local deploy

```bash
npm install
npx wrangler login
npm run deploy
```

### Cloudflare Workers Builds (dashboard)

`npx wrangler deploy` alone fails because OpenNext must be built first.

In **Workers → Settings → Build**:

| Setting | Value |
| --- | --- |
| **Build command** | `npm run build:worker` |
| **Deploy command** | `npx opennextjs-cloudflare deploy` |

Or use a single deploy command and leave build empty:

| Setting | Value |
| --- | --- |
| **Build command** | *(empty)* |
| **Deploy command** | `npm run deploy` |

Do **not** use only `npx wrangler deploy` — it skips the OpenNext build.

### Contact form delivery (optional)

The contact form posts to `/api/contact`. Without a webhook, it returns an error and asks users to email `hello@teachmemarketing.live` (no fake success).

```bash
npx wrangler secret put CONTACT_WEBHOOK_URL
```

For local Next.js testing:

```bash
# .env.local
CONTACT_WEBHOOK_URL=https://your-webhook.example
```

## Brand colours

Defined as CSS variables in `app/globals.css` (navy `#10133F`, violet `#4914D8`, and related palette).
