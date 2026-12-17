import type { Metadata } from "next";
import { Suspense } from "react";
import LoginForm from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "Student Login",
  description: "Sign in to access your Teach Me Marketing courses.",
};

export default function LoginPage() {
  return (
    <section className="section section-alt" style={{ minHeight: "70vh" }}>
      <div className="container" style={{ maxWidth: 480 }}>
        <div className="form-card">
          <span className="eyebrow">Students</span>
          <h1 style={{ fontSize: "1.8rem" }}>Sign in</h1>
          <p>Access your purchased courses and learning dashboard.</p>
          <Suspense fallback={<p>Loading…</p>}>
            <LoginForm />
          </Suspense>
          <div
            style={{
              marginTop: "1.5rem",
              padding: "1rem",
              background: "var(--lavender)",
              borderRadius: 12,
              fontSize: "0.88rem",
              color: "var(--navy)",
            }}
          >
            <strong>Razorpay test login</strong>
            <br />
            Email: <code>razorpay.test@teachmemarketing.live</code>
            <br />
            Password: <code>RazorpayTest@2026</code>
          </div>
        </div>
      </div>
    </section>
  );
}
