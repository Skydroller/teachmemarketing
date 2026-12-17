import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms & Conditions for Teach Me Marketing courses and website.",
};

export default function TermsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Terms &amp; Conditions</h1>
          <p className="meta">Last Updated: 16 December 2026</p>
        </div>
      </section>
      <section className="section">
        <div className="container legal">
          <p>
            Welcome to Teach Me Marketing. By accessing our website or enrolling in any of our
            courses, you agree to the following Terms &amp; Conditions.
          </p>

          <h2>About Our Services</h2>
          <p>
            Teach Me Marketing provides online educational and training services in Google Ads, Meta
            Ads and Website Development Using AI. All courses are delivered online through live
            classes and associated digital learning materials.
          </p>

          <h2>Course Enrolment</h2>
          <ul>
            <li>Students must provide accurate registration details.</li>
            <li>Course enrolment is confirmed after successful payment.</li>
            <li>
              Class schedules and joining instructions will be shared through registered contact
              details.
            </li>
            <li>Students must have a suitable internet connection and compatible device.</li>
          </ul>

          <h2>Course Fees and Payments</h2>
          <ul>
            <li>All course fees are displayed in Indian Rupees.</li>
            <li>Payments must be completed through the available payment options.</li>
            <li>Applicable taxes, if any, will be displayed or communicated before payment.</li>
            <li>Enrolment is subject to successful payment confirmation.</li>
          </ul>

          <h2>Course Access and Attendance</h2>
          <ul>
            <li>Courses are delivered according to the published schedule.</li>
            <li>Students are responsible for attending scheduled sessions.</li>
            <li>
              Recordings and learning materials, where provided, are subject to the stated access
              period.
            </li>
            <li>Teach Me Marketing may reschedule classes when necessary.</li>
          </ul>

          <h2>Intellectual Property</h2>
          <p>
            All course materials, videos, presentations, documents, designs and learning resources
            belong to Teach Me Marketing or their respective rights holders. Students may use these
            resources for personal educational purposes only. Reproduction, resale or redistribution
            without written permission is prohibited.
          </p>

          <h2>Student Responsibilities</h2>
          <p>
            Students must not share course login details, redistribute course materials, record or
            distribute classes without permission or use the platform for unlawful activities.
          </p>

          <h2>No Guarantee of Results</h2>
          <p>
            Our courses provide educational training and practical learning. We do not guarantee
            employment, income, clients, business results or advertising performance.
          </p>

          <h2>Cancellation and Refunds</h2>
          <p>
            All refund requests will be handled according to our{" "}
            <Link href="/refund-cancellation-policy/">Refund &amp; Cancellation Policy</Link>.
          </p>

          <h2>Limitation of Liability</h2>
          <p>
            Teach Me Marketing shall not be responsible for temporary interruptions caused by
            internet connectivity, third-party platforms, software outages or circumstances beyond
            reasonable control.
          </p>

          <h2>Changes to Terms</h2>
          <p>We reserve the right to update these Terms &amp; Conditions when necessary.</p>

          <h2>Contact</h2>
          <p>
            Email: <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </p>
        </div>
      </section>
    </>
  );
}
