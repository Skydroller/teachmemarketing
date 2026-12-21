import type { Metadata } from "next";
import CheckoutForm from "@/components/CheckoutForm";
import { formatPrice, siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Checkout",
  description: `Enrol in ${siteConfig.course.name}. Pay securely and get instant student login.`,
};

export default function CheckoutPage() {
  const course = siteConfig.course;

  return (
    <section className="section checkout-section">
      <div className="container checkout-layout">
        <aside className="checkout-summary">
          <span className="eyebrow">Checkout</span>
          <h1>{course.name}</h1>
          <p className="checkout-summary-lead">{course.description}</p>

          <div className="checkout-price-box">
            <div>
              <span className="checkout-mrp">{formatPrice(course.mrp)}</span>
              <strong className="checkout-deal">{formatPrice(course.price)}</strong>
            </div>
            <span className="checkout-access">
              {course.duration} · {course.mode} · 1-year dashboard access
            </span>
          </div>

          <h2 className="checkout-includes-title">What&apos;s included</h2>
          <ul className="checkout-includes">
            {course.modules.map((module) => (
              <li key={module.title}>
                <strong>{module.title}</strong>
                <span>{module.points[0]}</span>
              </li>
            ))}
            <li>
              <strong>Certificate of Completion</strong>
              <span>Receive a certificate after completing the course requirements.</span>
            </li>
          </ul>
        </aside>

        <div className="checkout-panel">
          <div className="checkout-panel-head">
            <h2>Complete your enrolment</h2>
            <p>Enter your details and pay. Login access is created automatically after payment.</p>
          </div>
          <CheckoutForm />
        </div>
      </div>
    </section>
  );
}
