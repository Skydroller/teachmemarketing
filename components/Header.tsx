"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/config";

function ZapIcon() {
  return (
    <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true" fill="none">
      <path
        d="M13 2.5 5.8 13.2h5.4L11 21.5l7.2-10.7H13L13 2.5z"
        fill="currentColor"
        opacity="0.95"
      />
    </svg>
  );
}

function GrabIcon() {
  return (
    <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true" fill="none">
      <path
        d="M8.5 11.2V7.4a1.4 1.4 0 0 1 2.8 0v3.2M11.3 10.6V6.6a1.4 1.4 0 0 1 2.8 0v4M14.1 10.8V7.8a1.4 1.4 0 1 1 2.8 0v6.1c0 2.7-1.9 5.1-4.6 5.6l-.8.15c-2.5.45-5-.95-5.7-3.35L5.2 13.2a1.5 1.5 0 0 1 2.1-2.05l1.2 1.05"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MarqueeIcon({ type }: { type: string }) {
  if (type === "grab") return <GrabIcon />;
  return <ZapIcon />;
}

export default function Header() {
  const pathname = usePathname();
  const onLogin = pathname.startsWith("/login");
  const onSignup = pathname.startsWith("/signup");
  const baseItems = siteConfig.announceMarquee;
  const marqueeItems = Array.from({ length: 8 }, (_, i) => baseItems[i % baseItems.length]);

  return (
    <div className="site-top">
      <div className="announce-bar" role="region" aria-label="Promotions">
        <div className="announce-track">
          {[0, 1].map((copy) => (
            <div className="announce-group" key={copy} aria-hidden={copy === 1}>
              {marqueeItems.map((item, i) => (
                <span key={`${copy}-${i}`} className="announce-item">
                  <span className="announce-icon" aria-hidden="true">
                    <MarqueeIcon type={item.icon} />
                  </span>
                  {item.text}
                  <span className="announce-sep" aria-hidden="true">
                    ·
                  </span>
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
              className={`btn btn-primary btn-sm header-login${onSignup ? " active" : ""}`}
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
