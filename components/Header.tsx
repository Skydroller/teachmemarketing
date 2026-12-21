"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/config";

export default function Header() {
  const pathname = usePathname();
  const onLogin = pathname.startsWith("/login");
  const onSignup = pathname.startsWith("/signup");

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="logo" href="/" aria-label={`${siteConfig.brand} home`}>
          <Image src="/images/logo.png" alt={siteConfig.brand} width={168} height={56} priority />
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
  );
}
