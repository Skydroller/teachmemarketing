"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/config";

const HIDDEN_PREFIXES = ["/login", "/signup", "/dashboard"];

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
      setVisible(window.scrollY > 48);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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
          <strong>{siteConfig.tagline}</strong>
          <span>Limited seats · Start learning today</span>
        </div>
        <Link
          className="btn btn-primary btn-reflect sticky-enroll-cta"
          href="/courses/"
          tabIndex={visible ? 0 : -1}
        >
          Enroll now
        </Link>
      </div>
    </div>
  );
}
