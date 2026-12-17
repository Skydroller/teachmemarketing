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
              style={{ height: 64, width: "auto", marginBottom: "1.5rem" }}
            />
            <h1>
              Learn Digital Marketing.
              <br />
              Build Real Skills.
            </h1>
            <p className="lead">
              Master Google Ads, Meta Ads and AI-powered Website Development with practical, live
              online training. Learn the skills to grow businesses, manage advertising campaigns and
              build professional websites.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="/courses/">
                Explore Courses
              </Link>
              <Link className="btn btn-secondary" href="/contact-us/">
                Enquire Now
              </Link>
            </div>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="hero-orb hero-orb-1" />
            <div className="hero-orb hero-orb-2" />
            <div className="hero-panel">
              <div>
                <strong>Live online training</strong>
                <span>Google Ads · Meta Ads · AI Websites</span>
              </div>
              <div className="hero-stats">
                <div>
                  <b>30</b>
                  <small>Day programs</small>
                </div>
                <div>
                  <b>Live</b>
                  <small>Interactive</small>
                </div>
                <div>
                  <b>Cert</b>
                  <small>On completion</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="courses">
        <div className="container">
          <Reveal className="section-head center">
            <span className="eyebrow">Our Courses</span>
            <h2>Learn Skills That Matter</h2>
            <p>Structured live programs designed for practical digital marketing and web skills.</p>
          </Reveal>
          <div className="course-grid">
            {siteConfig.courses.map((course) => (
              <Reveal as="article" className="course-card" key={course.id}>
                <span className="badge">Live Online</span>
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

      <section className="section section-alt">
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
                title: "Beginner Friendly",
                text: "Start learning from the fundamentals.",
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
                <p>Start your learning journey with Teach Me Marketing.</p>
              </div>
              <Link className="btn btn-light" href="/contact-us/">
                Get Started
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
