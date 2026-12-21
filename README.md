# Teach Me Marketing

Next.js (App Router) website for **Teach Me Marketing**, deployed on **Cloudflare Workers** via OpenNext.

## Pages

| URL | Page |
| --- | --- |
| `/` | Home |
| `/about-us/` | About Us |
| `/courses/` | Course & Pricing |
| `/signup/` | Create account → then checkout |
| `/checkout/` | Custom checkout (Razorpay) |
| `/checkout/success/` | Post-payment success |
| `/contact-us/` | Contact Us |
| `/login/` | Student login |
| `/dashboard/` | Student dashboard (auth required) |
| `/terms-and-conditions/` | Terms & Conditions |
| `/privacy-policy/` | Privacy Policy |
| `/refund-cancellation-policy/` | Refund & Cancellation |
| `/delivery-policy/` | Course Access & Delivery |
| `/payment-information/` | Payment Information |

## Supabase setup (student login)

1. Create a new project in the [Supabase dashboard](https://supabase.com/dashboard) (name suggestion: `teachmemarketing`).
2. Open **SQL Editor**, paste and run `supabase/migrations/20251217000000_initial_schema.sql`.
3. Copy **Project URL** + **anon key** + **service_role key** from **Project Settings → API**.
4. Create `.env.local` from `.env.example` and fill those values.
5. Run `supabase/migrations/20251221010000_single_course_checkout.sql` for the single-course checkout fields.
6. Seed the Razorpay test student (1-year access to the Ultimate course):

```bash
npm run seed:razorpay-test
```

### Enrolment flow

1. Student opens `/signup/` and creates an account (name, email, phone, password).
2. They are signed in and sent to `/checkout/` (details prefilled).
3. They pay via Razorpay Checkout on your page.
4. After payment succeeds, 1-year course access is granted and they land on `/dashboard/`.

Set `NEXT_PUBLIC_RAZORPAY_KEY_ID` + `RAZORPAY_KEY_SECRET` (and Cloudflare secrets for production).

### Email (Resend)

- **App emails** (contact form, signup welcome, payment confirmation): uses `RESEND_API_KEY` + `RESEND_FROM_EMAIL` in env / Cloudflare secrets. This is wired in code.
- **Supabase Auth emails** (password reset / built-in auth mail): configure SMTP in Supabase dashboard → Authentication → SMTP with Resend (`smtp.resend.com`). That is dashboard setup, not automatic from this repo alone.

### Razorpay test login

| Field | Value |
| --- | --- |
| Email | `razorpay.test@teachmemarketing.live` |
| Password | `RazorpayTest@2026` |

Purchased course access lasts **1 year** (`enrollments.access_ends_at`).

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

`npx wrangler deploy` alone fails — it skips the OpenNext build.

In **Workers → Settings → Build**, use this (then click **Save**):

| Setting | Value |
| --- | --- |
| **Build command** | *(leave empty)* |
| **Deploy command** | `npm run deploy` |

That single command runs `opennextjs-cloudflare build` then deploy.

Official two-step alternative (also click **Save**):

| Setting | Value |
| --- | --- |
| **Build command** | `npx @opennextjs/cloudflare build` |
| **Deploy command** | `npx @opennextjs/cloudflare deploy` |

If logs still show `Executing user deploy command: npx wrangler deploy`, the new settings were not saved.

### Email (Resend) + contact form

Contact form sends via Resend when `RESEND_API_KEY` is set.

```bash
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put RESEND_FROM_EMAIL
```

#### Supabase Auth emails (signup / reset) via Resend SMTP

In Supabase → **Project Settings → Authentication → SMTP Settings**:

| Setting | Value |
| --- | --- |
| Host | `smtp.resend.com` |
| Port | `465` |
| Username | `resend` |
| Password | your `RESEND_API_KEY` |
| Sender email | `hello@teachmemarketing.live` (after domain verify) |
| Sender name | `Teach Me Marketing` |

Verify `teachmemarketing.live` at [resend.com/domains](https://resend.com/domains) first. Until then, Resend only allows test sends to your account email.

## Brand colours

Defined as CSS variables in `app/globals.css` (navy `#10133F`, violet `#4914D8`, and related palette).
