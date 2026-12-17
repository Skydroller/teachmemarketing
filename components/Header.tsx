"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { siteConfig } from "@/lib/config";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about-us/", label: "About Us" },
  { href: "/courses/", label: "Courses" },
  { href: "/contact-us/", label: "Contact Us" },
];

function isActive(pathname: string, href: string) {
  const clean = href.replace(/\/$/, "") || "/";
  const path = pathname.replace(/\/$/, "") || "/";
  return path === clean || (clean !== "/" && path.startsWith(clean));
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const hideMarketingCta = pathname.startsWith("/login") || pathname.startsWith("/signup");

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="logo" href="/" aria-label={`${siteConfig.brand} home`}>
          <Image src="/images/logo.jpg" alt={siteConfig.brand} width={160} height={48} priority />
        </Link>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="primary-nav"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`nav-wrap${open ? " open" : ""}`} id="primary-nav">
          <nav className="nav" aria-label="Primary">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={isActive(pathname, link.href) ? "active" : undefined}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="nav-actions">
            <Link className="btn btn-secondary btn-sm" href="/login/" onClick={() => setOpen(false)}>
              Student Login
            </Link>
            {!hideMarketingCta ? (
              <Link className="btn btn-primary btn-sm" href="/courses/" onClick={() => setOpen(false)}>
                Explore Courses
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}
