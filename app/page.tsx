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
              src="/images/logo.jpg"
              alt={siteConfig.brand}
              width={200}
              height={64}
              priority
              style={{ height: 64, width: "auto", marginBottom: "1.25rem" }}
            />
            <p className="eyebrow" style={{ marginBottom: "0.75rem" }}>
              Live online · 1-year course access
            </p>
            <h1>
              Learn Digital Marketing.
              <br />
              Build Real Skills.
            </h1>
            <p className="lead">
              Master Google Ads, Meta Ads and AI-powered Website Development with practical live
              training — then watch recordings anytime for a full year after purchase.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="/courses/">
                Explore Courses
              </Link>
              <Link className="btn btn-secondary" href="/login/">
                Student Login
              </Link>
            </div>
            <p style={{ marginTop: "1.25rem", fontSize: "0.92rem" }}>
              From {formatPrice(siteConfig.courses[0].price)} · Secure checkout with Razorpay
            </p>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="hero-orb hero-orb-1" />
            <div className="hero-orb hero-orb-2" />
            <div className="hero-panel">
              <div>
                <strong>Job-ready marketing skills</strong>
                <span>Google Ads · Meta Ads · AI Websites</span>
              </div>
              <div className="hero-stats">
                <div>
                  <b>3</b>
                  <small>Live courses</small>
                </div>
                <div>
                  <b>1 yr</b>
                  <small>Video access</small>
                </div>
                <div>
                  <b>Live</b>
                  <small>Mentored</small>
                </div>
              </div>
            </div>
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
