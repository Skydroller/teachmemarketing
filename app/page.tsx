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
            <Image
              src="/images/aspirants-mentored.webp"
              alt="1 Lakh+ aspirants mentored"
              width={360}
              height={105}
              className="hero-aspirants"
              priority
            />
            <h1>The Ultimate Digital Marketing Course 2027</h1>
            <p className="lead">
              Master Google Ads, Meta Ads &amp; Website Development through practical, expert-led
              training. Learn to run successful ad campaigns, generate leads, drive sales, and build
              professional websites with real-world skills.
            </p>
            <ul className="hero-points">
              <li>
                <span className="hero-point-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                    <circle cx="12" cy="12" r="8" fill="currentColor" opacity="0.12" />
                    <circle cx="12" cy="12" r="7.25" stroke="currentColor" strokeWidth="1.8" />
                    <path d="M12 7.8v4.4l3 1.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span>Learn at Your Own Pace</span>
              </li>
              <li>
                <span className="hero-point-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                    <path d="M4.8 18V9.4A7.2 7.2 0 0 1 12 3a7.2 7.2 0 0 1 7.2 6.4V18" fill="currentColor" opacity="0.12" />
                    <path d="M4.8 18V9.4A7.2 7.2 0 0 1 12 3a7.2 7.2 0 0 1 7.2 6.4V18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M8.4 18h7.2M9.6 20.5h4.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    <circle cx="12" cy="10.5" r="2.1" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </span>
                <span>Live Doubt Sessions Access</span>
              </li>
              <li>
                <span className="hero-point-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                    <path d="M4.5 19 9.2 8.8l3 5.1 2.7-4.4L19.5 19Z" fill="currentColor" opacity="0.12" />
                    <path d="M4.5 19 9.2 8.8l3 5.1 2.7-4.4L19.5 19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M3.8 19h16.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </span>
                <span>Job-Ready Course</span>
              </li>
              <li>
                <span className="hero-point-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                    <rect x="4" y="4.5" width="16" height="15" rx="2.4" fill="currentColor" opacity="0.12" />
                    <rect x="4" y="4.5" width="16" height="15" rx="2.4" stroke="currentColor" strokeWidth="1.8" />
                    <path d="M8.2 12.4 10.7 15l5.1-5.4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span>Certificate of Completion</span>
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
              <p className="hero-per-day">Just ₹2.7 per day</p>
            </div>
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
