"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/config";

export default function Header() {
  const pathname = usePathname();
  const onLogin = pathname.startsWith("/login");
  const onSignup = pathname.startsWith("/signup");
  const marqueeItems = Array.from({ length: 8 }, () => siteConfig.announceMarquee);

  return (
    <div className="site-top">
      <div className="announce-bar" role="region" aria-label="Promotions">
        <div className="announce-track">
          {[0, 1].map((copy) => (
            <div className="announce-group" key={copy} aria-hidden={copy === 1}>
              {marqueeItems.map((text, i) => (
                <span key={`${copy}-${i}`} className="announce-item">
                  <span className="announce-dot" aria-hidden="true" />
                  {text}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <Link className="logo" href="/" aria-label={`${siteConfig.brand} home`}>
            <Image src="/images/logo.webp" alt={siteConfig.brand} width={168} height={56} priority />
          </Link>

          <div className="nav-actions header-auth">
            <Link
              className={`btn btn-secondary btn-sm${onLogin ? " active" : ""}`}
              href="/login/"
              aria-current={onLogin ? "page" : undefined}
            >
              Login
            </Link>
            <Link
              className={`btn btn-primary btn-sm${onSignup ? " active" : ""}`}
              href="/signup/"
              aria-current={onSignup ? "page" : undefined}
            >
              Sign up
            </Link>
          </div>
        </div>
      </header>
    </div>
  );
}
