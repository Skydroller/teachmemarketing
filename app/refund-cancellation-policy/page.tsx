import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description: "Refund and Cancellation Policy for Teach Me Marketing courses.",
};

export default function RefundPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Refund &amp; Cancellation Policy</h1>
          <p className="meta">Last Updated: 16 December 2026</p>
        </div>
      </section>
      <section className="section">
        <div className="container legal">
          <p>
            At Teach Me Marketing, we aim to provide a clear and transparent enrolment and payment
            experience.
          </p>

          <h2>Course Cancellation by Student</h2>
          <p>
            Students may request cancellation within 24 hours of successful payment, provided the
            first live class has not started and course access or learning materials have not been
            activated. Approved requests under these conditions will be eligible for a refund.
          </p>

          <h2>Non-Refundable Situations</h2>
          <p>Refunds will generally not be provided:</p>
          <ul>
            <li>After the first live class has started.</li>
            <li>After course materials or recordings have been accessed.</li>
            <li>When the student has completed or substantially used the course.</li>
            <li>For missed classes due to personal scheduling issues.</li>
            <li>For individual learning outcomes.</li>
          </ul>

          <h2>Cancellation by Teach Me Marketing</h2>
          <p>
            If Teach Me Marketing cancels a course and cannot provide a suitable alternative,
            students will be eligible for a refund of the amount paid for that course.
          </p>

          <h2>Duplicate or Failed Payments</h2>
          <p>
            Duplicate payments will be reviewed and refunded after verification. If a payment is
            deducted but enrolment is not confirmed, customers should contact support.
          </p>

          <h2>Refund Processing</h2>
          <p>
            Approved refunds will be initiated to the original payment method. Refunds may take
            approximately 5–7 business days after approval to reflect, depending on the bank or
            payment provider.
          </p>

          <h2>How to Request a Refund</h2>
          <p>
            Email: <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </p>
          <p>Include:</p>
          <ul>
            <li>Student Name</li>
            <li>Registered Email</li>
            <li>Course Name</li>
            <li>Payment Transaction ID</li>
            <li>Reason for Refund</li>
          </ul>

          <h2>Contact</h2>
          <p>
            Teach Me Marketing
            <br />
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </p>
        </div>
      </section>
    </>
  );
}
