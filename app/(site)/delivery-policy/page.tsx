import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Course Access & Delivery Policy",
  description: "Course Access and Delivery Policy for Teach Me Marketing.",
};

export default function DeliveryPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Course Access &amp; Delivery Policy</h1>
          <p className="meta">Last Updated: 16 December 2026</p>
        </div>
      </section>
      <section className="section">
        <div className="container legal">
          <p>
            Teach Me Marketing provides online educational services. All courses are delivered
            digitally through live online sessions and electronic learning resources.
          </p>

          <h2>Delivery Method</h2>
          <p>
            After successful payment and enrolment confirmation, students will receive course-related
            information through their registered email address. This may include:
          </p>
          <ul>
            <li>Course enrolment confirmation.</li>
            <li>Live class schedule.</li>
            <li>Online class joining links.</li>
            <li>Learning instructions and resources.</li>
          </ul>

          <h2>Delivery Timeline</h2>
          <p>
            Course access and joining instructions will generally be shared within 24 hours of
            successful payment confirmation. The actual commencement date depends on the selected
            course schedule.
          </p>

          <h2>Technical Requirements</h2>
          <p>Students are responsible for having:</p>
          <ul>
            <li>Laptop or desktop computer.</li>
            <li>Stable internet connection.</li>
            <li>Working email address.</li>
            <li>Access to the required online meeting platform.</li>
          </ul>

          <h2>Access Support</h2>
          <p>
            For missing confirmation or joining instructions, contact:{" "}
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </p>

          <h2>Physical Shipping</h2>
          <p>
            No physical products are sold or shipped through this website. All services are provided
            digitally.
          </p>
        </div>
      </section>
    </>
  );
}
