import Image from "next/image";
import Link from "next/link";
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

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/courses/", label: "Courses" },
  { href: "/about-us/", label: "About" },
  { href: "/contact-us/", label: "Contact" },
];

const legalLinks = [
  { href: "/terms-and-conditions/", label: "Terms" },
  { href: "/privacy-policy/", label: "Privacy" },
  { href: "/refund-cancellation-policy/", label: "Refunds" },
  { href: "/delivery-policy/", label: "Delivery" },
  { href: "/payment-information/", label: "Payments" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Image src="/images/logo.png" alt={siteConfig.brand} width={150} height={50} />
            <p className="tagline">{siteConfig.tagline}</p>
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
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="footer-col">
              <h4>Legal</h4>
              {legalLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="footer-col">
              <h4>Contact</h4>
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              <a href={`https://${siteConfig.website}`} rel="noopener noreferrer">
                {siteConfig.website}
              </a>
              <span className="footer-hours">{siteConfig.supportHours}</span>
            </div>
          </div>
        </div>

        <div className="footer-offices">
          {siteConfig.offices.map((office) => (
            <address className="footer-office" key={office.city}>
              <strong>{office.city}</strong>
              <span>{office.address}</span>
            </address>
          ))}
        </div>

        <div className="footer-bottom">
          <span>© 2026 {siteConfig.brand}. All Rights Reserved.</span>
          <div className="footer-bottom-links">
            <Link href="/login/">Login</Link>
            <Link href="/signup/">Sign up</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
