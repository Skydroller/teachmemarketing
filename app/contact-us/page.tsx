import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Have questions about our courses, enrolment or online classes? Get in touch with Teach Me Marketing.",
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Contact</span>
          <h1>Get in Touch</h1>
          <p className="meta">
            Have questions about our courses, enrolment or online classes? We&apos;re here to help
            you choose the right learning program.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-layout">
          <Reveal as="aside" className="contact-card">
            <h2>Contact Information</h2>
            <p>Reach out and our team will respond during support hours.</p>
            <ul className="contact-list">
              <li>
                <strong>Brand</strong>
                <span>{siteConfig.brand}</span>
              </li>
              <li>
                <strong>Email</strong>
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </li>
              <li>
                <strong>Website</strong>
                <a href={`https://${siteConfig.website}`} rel="noopener noreferrer">
                  {siteConfig.website}
                </a>
              </li>
              <li>
                <strong>Phone</strong>
                <span>{siteConfig.phone}</span>
              </li>
              {siteConfig.offices.map((office) => (
                <li key={office.city}>
                  <strong>{office.city}</strong>
                  <span>{office.address}</span>
                </li>
              ))}
              <li>
                <strong>Support Hours</strong>
                <span>{siteConfig.supportHours}</span>
              </li>
            </ul>
          </Reveal>

          <Reveal className="form-card">
            <h2>Send an Enquiry</h2>
            <p>Fill in the form and we will get back to you.</p>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
