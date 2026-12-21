import type { Metadata } from "next";
import { formatPrice, siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Payment Information",
  description: "Payment methods and pricing information for Teach Me Marketing courses.",
};

export default function PaymentPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Payment Information</h1>
          <p className="meta">
            Teach Me Marketing provides online payment facilities for purchasing educational courses.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container legal">
          <h2>Available Payment Methods</h2>
          <p>Customers may be able to pay using methods enabled at checkout, including:</p>
          <ul>
            <li>UPI</li>
            <li>Debit Cards</li>
            <li>Credit Cards</li>
            <li>Net Banking</li>
            <li>Other supported payment methods</li>
          </ul>
          <p>Payments are processed through our authorised payment gateway.</p>

          <h2>Course Pricing</h2>
          <p>All prices are displayed in Indian Rupees.</p>
          <ul>
            {siteConfig.courses.map((course) => (
              <li key={course.id}>
                {course.name} – {formatPrice(course.price)}
              </li>
            ))}
          </ul>

          <h2>Payment Confirmation</h2>
          <p>
            After successful payment, students will receive an enrolment confirmation through their
            registered email address. If a payment is deducted but confirmation is not received,
            please contact: <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </p>
          <p>Please include the payment transaction reference.</p>
        </div>
      </section>
    </>
  );
}
