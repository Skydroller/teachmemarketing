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
            <div className="hero-proof">
              <Image
                src="/images/aspirants-mentored.webp"
                alt="1 Lakh+ aspirants mentored"
                width={148}
                height={43}
                className="hero-aspirants"
                priority
              />
              <div className="hero-rating" aria-label="Google rating 4.5 out of 5 from 769 reviews">
                <svg className="hero-rating-google" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                <span className="hero-rating-score">{siteConfig.googleRating.score}</span>
                <svg className="hero-rating-star" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true">
                  <path fill="#F4B400" d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.27l-5.8 3.1 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z" />
                </svg>
                <span className="hero-rating-dot" aria-hidden="true" />
                <span className="hero-rating-count">{siteConfig.googleRating.reviews}</span>
              </div>
            </div>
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
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none">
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
              <p className="hero-per-day">Just ₹2.7 per day</p>
            </div>
          </div>
          <div className="hero-visual">
            <Image
              src="/images/hero.png"
              alt="Digital marketing instructor with Google, Meta, YouTube and website tools"
              width={655}
              height={655}
              priority
              className="hero-image"
              quality={100}
            />
          </div>
        </div>
      </section>

      <section className="section audience-section" id="who-is-this-for">
        <div className="container">
          <Reveal className="section-head center">
            <h2>Who Is This Course For?</h2>
            <p>Built for learners who want practical digital skills and real career outcomes.</p>
          </Reveal>

          <div className="audience-layout">
            <ul className="audience-list">
              {[
                {
                  title: "College & Final-Year Students",
                  text: "Build industry-ready skills, earn certificates, and prepare for internships and future career opportunities.",
                },
                {
                  title: "Career Switchers",
                  text: "Transition into the digital marketing industry with practical skills and hands-on training.",
                },
                {
                  title: "Women Looking for Work-from-Home Opportunities",
                  text: "Learn digital skills to explore freelancing, remote work, and flexible career opportunities.",
                },
                {
                  title: "Graduates & Job Seekers",
                  text: "Gain in-demand digital marketing skills to improve your career prospects and stand out in the job market.",
                },
                {
                  title: "Aspiring Freelancers",
                  text: "Learn to manage digital marketing projects, work with clients, and build your own freelance career.",
                },
                {
                  title: "Entrepreneurs & Business Owners",
                  text: "Learn how to promote your business, reach the right audience, generate leads, and grow online.",
                },
              ].map((item) => (
                <li className="audience-item" key={item.title}>
                  <span className="audience-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
                      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
                      <path
                        d="m8.2 12.2 2.5 2.5 5.1-5.3"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <div className="audience-copy">
                    <strong>{item.title}</strong>
                    <p>{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <Reveal className="audience-books">
              <Image
                src="/images/course-books.png"
                alt="Meta Ads, Google Ads and Website Development course books"
                width={1024}
                height={682}
                className="audience-books-image"
                quality={100}
              />
            </Reveal>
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
