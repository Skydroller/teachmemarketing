import type { Metadata } from "next";
import Link from "next/link";
import CheckoutSuccessClient from "@/components/CheckoutSuccessClient";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Enrolment successful",
  description: "Payment successful. Your student login is ready.",
};

export default function CheckoutSuccessPage() {
  return (
    <section className="section checkout-success-section">
      <div className="container checkout-success">
        <span className="eyebrow">Payment successful</span>
        <h1>You&apos;re enrolled</h1>
        <p>
          Welcome to {siteConfig.course.name}. Your student login has been created automatically —
          we also emailed your credentials.
        </p>
        <CheckoutSuccessClient />
        <div className="checkout-success-actions">
          <Link className="btn btn-primary" href="/dashboard/">
            Go to dashboard
          </Link>
          <Link className="btn btn-secondary" href="/login/">
            Student login
          </Link>
        </div>
      </div>
    </section>
  );
}
