import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { siteConfig } from "@/lib/config";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18" fill="none">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18" fill="currentColor">
      <path d="M14.5 8.5V6.8c0-.7.5-1.1 1.2-1.1H17V3h-2.2C12.2 3 11 4.4 11 6.6v1.9H9v2.7h2V21h3.5v-9.8h2.4l.4-2.7h-2.8z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18" fill="currentColor">
      <path d="M22.5 7.2a3 3 0 0 0-2.1-2.1C18.6 4.6 12 4.6 12 4.6s-6.6 0-8.4.5A3 3 0 0 0 1.5 7.2 31.4 31.4 0 0 0 1 12a31.4 31.4 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.8.5 8.4.5 8.4.5s6.6 0 8.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 23 12a31.4 31.4 0 0 0-.5-4.8zM10 15.2V8.8L15.5 12 10 15.2z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" width="15" height="15" fill="none">
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.7" />
      <path d="M4 7.5 12 13l8-5.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" width="15" height="15" fill="none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
      <path d="M3 12h18M12 3c2.5 2.8 3.8 5.8 3.8 9s-1.3 6.2-3.8 9c-2.5-2.8-3.8-5.8-3.8-9s1.3-6.2 3.8-9z" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" width="15" height="15" fill="none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
      <path d="M12 7v5.2l3.2 1.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" width="14" height="14" fill="none">
      <path
        d="M12 21s6.5-5.2 6.5-10.2A6.5 6.5 0 0 0 12 4.3a6.5 6.5 0 0 0-6.5 6.5C5.5 15.8 12 21 12 21z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10.8" r="2.1" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

function HomeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" width="15" height="15" fill="none">
      <path d="M4 11.2 12 4.5l8 6.7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6.5 10.5V19h11V10.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CoursesIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" width="15" height="15" fill="none">
      <path d="M4 7.5 12 4l8 3.5v9L12 20l-8-3.5v-9z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M12 4v16M4 7.5l8 3.5 8-3.5" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}

function AboutIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" width="15" height="15" fill="none">
      <circle cx="12" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.7" />
      <path d="M5.5 19c1.4-3 3.7-4.5 6.5-4.5s5.1 1.5 6.5 4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function ContactIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" width="15" height="15" fill="none">
      <path d="M5 6.5h14v11H5z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="m5.5 7.5 6.5 5 6.5-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function TermsIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" width="15" height="15" fill="none">
      <path d="M7 4.5h7.5L19 9v10.5H7z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M14.5 4.5V9H19M9.5 12.5h5M9.5 15.5h5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PrivacyIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" width="15" height="15" fill="none">
      <path d="M12 3.5 19 6.5v5.2c0 4.3-2.9 7.5-7 8.8-4.1-1.3-7-4.5-7-8.8V6.5L12 3.5z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M9.8 12.2 11.4 13.8 14.5 10.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function RefundsIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" width="15" height="15" fill="none">
      <path d="M7.5 8.5H5.2A7 7 0 1 1 5 15.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M7.5 5v3.5H11" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DeliveryIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" width="15" height="15" fill="none">
      <path d="M3.5 8h10v8.5h-10z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M13.5 10.5H18l2.5 3v3h-7" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <circle cx="7" cy="17.5" r="1.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17" cy="17.5" r="1.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function PaymentsIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" width="15" height="15" fill="none">
      <rect x="3.5" y="6" width="17" height="12" rx="2" stroke="currentColor" strokeWidth="1.7" />
      <path d="M3.5 10h17M7 14.5h4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function LoginIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" width="14" height="14" fill="none">
      <path d="M10 12h9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="m15.5 8.5 3.5 3.5-3.5 3.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13 5.5H6.5A2 2 0 0 0 4.5 7.5v9a2 2 0 0 0 2 2H13" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function SignupIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" width="14" height="14" fill="none">
      <circle cx="12" cy="8" r="3" stroke="currentColor" strokeWidth="1.7" />
      <path d="M6 18.5c1.2-2.6 3.2-3.9 6-3.9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M16.5 14.5v5M14 17h5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

const quickLinks: { href: string; label: string; icon: ReactNode }[] = [
  { href: "/", label: "Home", icon: <HomeIcon /> },
  { href: "/checkout/", label: "Enrol Now", icon: <CoursesIcon /> },
  { href: "/about-us/", label: "About", icon: <AboutIcon /> },
  { href: "/contact-us/", label: "Contact", icon: <ContactIcon /> },
];

const legalLinks: { href: string; label: string; icon: ReactNode }[] = [
  { href: "/terms-and-conditions/", label: "Terms", icon: <TermsIcon /> },
  { href: "/privacy-policy/", label: "Privacy", icon: <PrivacyIcon /> },
  { href: "/refund-cancellation-policy/", label: "Refunds", icon: <RefundsIcon /> },
  { href: "/delivery-policy/", label: "Delivery", icon: <DeliveryIcon /> },
  { href: "/payment-information/", label: "Payments", icon: <PaymentsIcon /> },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Image src="/images/logo.webp" alt={siteConfig.brand} width={150} height={50} />
            <p className="footer-desc">{siteConfig.footerDescription}</p>
            <p className="footer-motto">{siteConfig.footerMotto}</p>
            <div className="footer-social" aria-label="Social media">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <InstagramIcon />
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <FacebookIcon />
              </a>
              <a
                href={siteConfig.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                <YouTubeIcon />
              </a>
            </div>
          </div>

          <div className="footer-links">
            <div className="footer-col">
              <h4>Explore</h4>
              {quickLinks.map((link) => (
                <Link key={link.href} className="footer-link-item" href={link.href}>
                  {link.icon}
                  <span>{link.label}</span>
                </Link>
              ))}
            </div>
            <div className="footer-col">
              <h4>Legal</h4>
              {legalLinks.map((link) => (
                <Link key={link.href} className="footer-link-item" href={link.href}>
                  {link.icon}
                  <span>{link.label}</span>
                </Link>
              ))}
            </div>
            <div className="footer-col">
              <h4>Contact</h4>
              <a className="footer-contact-item" href={`mailto:${siteConfig.email}`}>
                <MailIcon />
                <span>{siteConfig.email}</span>
              </a>
              <a
                className="footer-contact-item"
                href={`https://${siteConfig.website}`}
                rel="noopener noreferrer"
              >
                <GlobeIcon />
                <span>{siteConfig.website}</span>
              </a>
              <span className="footer-contact-item footer-hours">
                <ClockIcon />
                <span>{siteConfig.supportHours}</span>
              </span>
            </div>
          </div>
        </div>

        <div className="footer-offices">
          {siteConfig.offices.map((office) => (
            <address className="footer-office" key={office.city}>
              <strong>
                <PinIcon />
                {office.city}
              </strong>
              <span>{office.address}</span>
            </address>
          ))}
        </div>

        <div className="footer-bottom">
          <span>© 2026 {siteConfig.brand}. All Rights Reserved.</span>
          <div className="footer-bottom-links">
            <Link className="footer-bottom-link" href="/login/">
              <LoginIcon />
              Login
            </Link>
            <Link className="footer-bottom-link" href="/signup/">
              <SignupIcon />
              Sign up
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
