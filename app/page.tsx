import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { formatPrice, siteConfig } from "@/lib/config";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="hero-rating" aria-label="Google rating 4.5 out of 5 from 769 reviews">
              <svg className="hero-rating-google" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              <span className="hero-rating-score">{siteConfig.googleRating.score}</span>
              <svg className="hero-rating-star" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                <path fill="#F4B400" d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.27l-5.8 3.1 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z" />
              </svg>
              <span className="hero-rating-dot" aria-hidden="true" />
              <span className="hero-rating-count">{siteConfig.googleRating.reviews}</span>
            </div>
            <h1>The Ultimate Digital Marketing Course 2027</h1>
            <p className="lead">
              Master Google Ads, Meta Ads &amp; Website Development with practical, industry-focused
              training from experienced professionals. Learn to run high-converting ad campaigns,
              generate quality leads, drive sales, and build professional websites from scratch.
              Develop in-demand skills, work on real-world projects, and become career-ready — all
              at an affordable price.
            </p>
            <ul className="hero-points">
              <li>
                <span className="hero-point-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
                    <circle cx="12" cy="12" r="8.25" stroke="currentColor" strokeWidth="1.7" />
                    <path d="M12 8v4l2.5 1.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  </svg>
                </span>
                Learn at Your Own Pace
              </li>
              <li>
                <span className="hero-point-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
                    <path d="M4.5 17.5V9.2A7.5 7.5 0 0 1 12 2.5a7.5 7.5 0 0 1 7.5 6.7v8.3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                    <path d="M8.2 17.5h7.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                    <path d="M9.5 20.5h5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                    <path d="M9 11.5h6M9 8.5h4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  </svg>
                </span>
                Live Doubt Sessions Access
              </li>
              <li>
                <span className="hero-point-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
                    <path d="M4.5 18.5 9 8.5l3.2 5.2L15 9.8l4.5 8.7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M3.5 18.5h17" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  </svg>
                </span>
                Job-Ready Course
              </li>
              <li>
                <span className="hero-point-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
                    <rect x="4" y="5" width="16" height="14" rx="2" stroke="currentColor" strokeWidth="1.7" />
                    <path d="M8 12.2 10.2 14.5 16 8.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                Certificate of Completion
              </li>
            </ul>
            <div className="hero-actions">
              <Link className="btn btn-enroll btn-reflect" href="/courses/">
                Enroll now
                <span className="btn-enroll-arrow" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                    <path
                      d="M5 12h12.5M13 6.5 18.5 12 13 17.5"
                      stroke="url(#enrollArrowGrad)"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <defs>
                      <linearGradient id="enrollArrowGrad" x1="5" y1="6" x2="19" y2="18" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#F5F7FA" />
                        <stop offset="0.5" stopColor="#C8CDD5" />
                        <stop offset="1" stopColor="#8E959E" />
                      </linearGradient>
                    </defs>
                  </svg>
                </span>
              </Link>
            </div>
            <p className="hero-per-day">Enroll Now For Just ₹2.7 per day</p>
            <Image
              src="/images/aspirants-mentored.webp"
              alt="1 Lakh+ aspirants mentored"
              width={360}
              height={105}
              className="hero-aspirants"
              priority
            />
          </div>
          <div className="hero-visual">
            <Image
              src="/images/hero.webp"
              alt="Digital marketing instructor with Google, Meta, YouTube and website tools"
              width={655}
              height={655}
              priority
              className="hero-image"
            />
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: "2.5rem", paddingBottom: "2.5rem" }}>
        <div className="container">
          <div className="format-grid">
            {[
              { label: "Mode", value: "Live online classes" },
              { label: "Language", value: "Hinglish" },
              { label: "Access", value: "1 year after purchase" },
              { label: "Support", value: "Enrolment help via email" },
              { label: "Certificate", value: "On completion" },
              { label: "Payments", value: "Razorpay checkout" },
            ].map((item) => (
              <div className="format-item" key={item.label}>
                <strong>{item.label}</strong>
                <span>{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt" id="courses">
        <div className="container">
          <Reveal className="section-head center">
            <span className="eyebrow">Our Courses</span>
            <h2>Learn Skills That Matter</h2>
            <p>
              Structured live programs with practical work — unlock the student dashboard after
              purchase.
            </p>
          </Reveal>
          <div className="course-grid">
            {siteConfig.courses.map((course) => (
              <Reveal as="article" className="course-card" key={course.id}>
                <span className="badge">Live Online · 1 year access</span>
                <h3>{course.name}</h3>
                <p>{course.description}</p>
                <div className="course-meta">
                  <span>{course.duration}</span>
                  <span className="price">{formatPrice(course.price)}</span>
                </div>
                <Link className="btn btn-primary" href={`/courses/#${course.id}`}>
                  View Course
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head center">
            <span className="eyebrow">Why Choose Us</span>
            <h2>Learn by Doing, Not Just Watching</h2>
          </Reveal>
          <div className="feature-grid">
            {[
              {
                n: "01",
                title: "Live Online Classes",
                text: "Learn directly through interactive online sessions.",
              },
              {
                n: "02",
                title: "Practical Training",
                text: "Work on practical examples and projects.",
              },
              {
                n: "03",
                title: "1-Year Video Access",
                text: "Revisit recordings from your student dashboard for 12 months.",
              },
              {
                n: "04",
                title: "Industry-Relevant Skills",
                text: "Learn tools and techniques used in digital marketing.",
              },
            ].map((item) => (
              <Reveal className="feature" key={item.n}>
                <div className="feature-icon">{item.n}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>

          <div style={{ marginTop: "3rem" }}>
            <Reveal className="cta-band">
              <div>
                <h2>Ready to Upgrade Your Skills?</h2>
                <p>Enrol now, or sign in if you already purchased a course.</p>
              </div>
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                <Link className="btn btn-light" href="/courses/">
                  Get Started
                </Link>
                <Link className="btn btn-secondary" href="/login/" style={{ borderColor: "rgba(255,255,255,0.35)", color: "white" }}>
                  Student Login
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
