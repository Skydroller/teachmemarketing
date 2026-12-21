"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { formatPrice, siteConfig } from "@/lib/config";

const HIDDEN_PREFIXES = ["/login", "/signup", "/dashboard", "/checkout"];

export default function StickyEnrollBar() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const hidden = HIDDEN_PREFIXES.some((prefix) => pathname.startsWith(prefix));

  useEffect(() => {
    if (hidden) {
      setVisible(false);
      return;
    }

    const onScroll = () => {
      const footer = document.querySelector(".site-footer");
      const footerTop = footer?.getBoundingClientRect().top ?? Number.POSITIVE_INFINITY;
      const nearFooter = footerTop < window.innerHeight - 24;
      setVisible(window.scrollY > 48 && !nearFooter);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [hidden]);

  if (hidden) return null;

  return (
    <div
      className={`sticky-enroll${visible ? " is-visible" : ""}`}
      role="region"
      aria-label="Enrolment shortcut"
      aria-hidden={!visible}
    >
      <div className="container sticky-enroll-inner">
        <div className="sticky-enroll-copy">
          <span className="sticky-enroll-badge">Limited seats</span>
          <strong className="sticky-enroll-title">The Ultimate Marketing Course</strong>
          <div className="sticky-enroll-price">
            <span className="sticky-enroll-mrp">{formatPrice(siteConfig.offer.mrp)}</span>
            <span className="sticky-enroll-deal">{formatPrice(siteConfig.offer.price)}</span>
          </div>
        </div>

        <Link
          className="btn btn-enroll btn-reflect sticky-enroll-cta"
          href="/signup/"
          tabIndex={visible ? 0 : -1}
        >
          Enroll now
          <span className="btn-enroll-arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none">
              <path
                d="M6 12h11M13.5 8 18 12l-4.5 4"
                stroke="#5b6472"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </Link>
      </div>
    </div>
  );
}
