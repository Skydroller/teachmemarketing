import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Teach Me Marketing.",
};

export default function PrivacyPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Privacy Policy</h1>
          <p className="meta">Last Updated: 16 December 2026</p>
        </div>
      </section>
      <section className="section">
        <div className="container legal">
          <p>
            At Teach Me Marketing, we respect your privacy and are committed to protecting the
            personal information you share with us.
          </p>

          <h2>Information We Collect</h2>
          <p>We may collect:</p>
          <ul>
            <li>Full Name</li>
            <li>Email Address</li>
            <li>Mobile Number</li>
            <li>Course Selection</li>
            <li>Payment and transaction reference details</li>
            <li>Contact form information</li>
          </ul>

          <h2>How We Use Your Information</h2>
          <p>We use collected information to:</p>
          <ul>
            <li>Respond to enquiries.</li>
            <li>Process course registrations.</li>
            <li>Confirm payments.</li>
            <li>Share class schedules.</li>
            <li>Provide course updates.</li>
            <li>Improve our website and services.</li>
          </ul>

          <h2>Payment Information</h2>
          <p>
            Online payments are processed through authorised third-party payment service providers,
            including Razorpay where available. We do not store complete card details, UPI PINs or
            banking passwords on our website.
          </p>

          <h2>Sharing of Information</h2>
          <p>
            We do not sell personal information. Information may be shared with service providers
            when necessary to operate our website, process payments and deliver our services.
          </p>

          <h2>Cookies and Analytics</h2>
          <p>
            Our website may use cookies and analytics technologies to understand website usage and
            improve user experience.
          </p>

          <h2>Data Security</h2>
          <p>
            We take reasonable measures to protect personal information against unauthorised access,
            misuse, loss or disclosure.
          </p>

          <h2>Your Rights</h2>
          <p>
            You may contact us to request access, correction or deletion of your personal
            information, subject to applicable legal requirements.
          </p>

          <h2>Third-Party Websites</h2>
          <p>
            Our website may contain links to external services. We are not responsible for their
            independent privacy practices.
          </p>

          <h2>Policy Updates</h2>
          <p>Changes will be published on this page.</p>

          <h2>Contact</h2>
          <p>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </p>
        </div>
      </section>
    </>
  );
}
