import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Image src="/images/logo.png" alt={siteConfig.brand} width={168} height={56} />
            <p className="tagline">{siteConfig.tagline}</p>
            <p>
              Practical online training in Google Ads, Meta Ads and AI-powered Website Development.
            </p>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <Link href="/">Home</Link>
            <Link href="/about-us/">About Us</Link>
            <Link href="/courses/">Courses</Link>
            <Link href="/contact-us/">Contact Us</Link>
          </div>
          <div className="footer-col">
            <h4>Legal</h4>
            <Link href="/terms-and-conditions/">Terms &amp; Conditions</Link>
            <Link href="/privacy-policy/">Privacy Policy</Link>
            <Link href="/refund-cancellation-policy/">Refund &amp; Cancellation</Link>
            <Link href="/delivery-policy/">Course Access &amp; Delivery</Link>
            <Link href="/payment-information/">Payment Information</Link>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            <a href={`https://${siteConfig.website}`} rel="noopener noreferrer">
              {siteConfig.website}
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 {siteConfig.brand}. All Rights Reserved.</span>
          <span>{siteConfig.supportHours}</span>
        </div>
      </div>
    </footer>
  );
}
