import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/config";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="auth-shell">
      <div className="auth-shell-bg" aria-hidden="true" />
      <div className="auth-shell-inner">
        <Link className="auth-logo" href="/" aria-label={`${siteConfig.brand} home`}>
          <Image src="/images/logo.webp" alt={siteConfig.brand} width={168} height={56} priority />
        </Link>
        <main className="auth-main">{children}</main>
        <footer className="auth-footer">
          <p>
            © {new Date().getFullYear()} {siteConfig.brand}. All rights reserved.
          </p>
          <p>
            <Link href="/terms-and-conditions/">Terms of Service</Link>
            {" · "}
            <Link href="/privacy-policy/">Privacy Policy</Link>
          </p>
        </footer>
      </div>
    </div>
  );
}
