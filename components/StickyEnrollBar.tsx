"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { formatPrice, siteConfig } from "@/lib/config";

const HIDDEN_PREFIXES = ["/login", "/signup", "/dashboard"];
const TIMER_KEY = "tmm-enroll-deadline";
const TIMER_MS = 6 * 60 * 60 * 1000;

type TimeLeft = { hours: string; minutes: string; seconds: string };

function pad(n: number) {
  return String(Math.max(0, n)).padStart(2, "0");
}

function getDeadline() {
  const existing = Number(localStorage.getItem(TIMER_KEY) || 0);
  const now = Date.now();
  if (existing > now) return existing;
  const next = now + TIMER_MS;
  localStorage.setItem(TIMER_KEY, String(next));
  return next;
}

function splitTime(ms: number): TimeLeft {
  const total = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  return { hours: pad(hours), minutes: pad(minutes), seconds: pad(seconds) };
}

export default function StickyEnrollBar() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    hours: "06",
    minutes: "00",
    seconds: "00",
  });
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

  useEffect(() => {
    if (hidden) return;

    let deadline = getDeadline();

    const tick = () => {
      const remaining = deadline - Date.now();
      if (remaining <= 0) {
        deadline = Date.now() + TIMER_MS;
        localStorage.setItem(TIMER_KEY, String(deadline));
        setTimeLeft(splitTime(TIMER_MS));
        return;
      }
      setTimeLeft(splitTime(remaining));
    };

    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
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
          <strong>{siteConfig.tagline}</strong>
          <div className="sticky-enroll-price">
            <span className="sticky-enroll-mrp">{formatPrice(siteConfig.offer.mrp)}</span>
            <span className="sticky-enroll-deal">{formatPrice(siteConfig.offer.price)}</span>
            <span className="sticky-enroll-save">Offer ends soon</span>
          </div>
        </div>

        <div className="sticky-enroll-timer" aria-live="polite" aria-label="6 hour offer countdown">
          <div className="timer-unit">
            <strong>{timeLeft.hours}</strong>
            <span>Hrs</span>
          </div>
          <span className="timer-sep" aria-hidden="true">
            :
          </span>
          <div className="timer-unit">
            <strong>{timeLeft.minutes}</strong>
            <span>Min</span>
          </div>
          <span className="timer-sep" aria-hidden="true">
            :
          </span>
          <div className="timer-unit">
            <strong>{timeLeft.seconds}</strong>
            <span>Sec</span>
          </div>
        </div>

        <Link
          className="btn btn-enroll btn-reflect sticky-enroll-cta"
          href="/courses/"
          tabIndex={visible ? 0 : -1}
        >
          Enroll now
          <span className="btn-enroll-arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
              <path
                d="M5 12h12.5M13 6.5 18.5 12 13 17.5"
                stroke="url(#stickyEnrollArrowGrad)"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <defs>
                <linearGradient id="stickyEnrollArrowGrad" x1="5" y1="6" x2="19" y2="18" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#F5F7FA" />
                  <stop offset="0.5" stopColor="#C8CDD5" />
                  <stop offset="1" stopColor="#8E959E" />
                </linearGradient>
              </defs>
            </svg>
          </span>
        </Link>
      </div>
    </div>
  );
}
