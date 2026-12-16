# Teach Me Marketing

Static HTML website for **Teach Me Marketing**, deployed on **Cloudflare Workers**.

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
public/js/config.js
```

Course prices, durations, phone, and address placeholders all live there.

## Local development

```bash
npm install
npm run dev
```

## Deploy to Cloudflare Workers

```bash
npm install
npx wrangler login
npm run deploy
```

### Contact form delivery (optional)

The contact form posts to `/api/contact`. Without a webhook, it returns an error and asks users to email `hello@teachmemarketing.live` (no fake success).

To enable delivery:

```bash
npx wrangler secret put CONTACT_WEBHOOK_URL
```

Use any HTTPS endpoint that accepts JSON (Zapier, Make, Formspark, custom API, etc.).

## Brand colours

Defined as CSS variables in `public/css/styles.css` (navy `#10133F`, violet `#4914D8`, and related palette).
