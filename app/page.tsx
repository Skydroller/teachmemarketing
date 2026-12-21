import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import TestimonialsSlider from "@/components/TestimonialsSlider";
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
              <Link className="btn btn-enroll btn-reflect" href="/checkout/">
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

      <section className="section gains-section" id="what-you-gain">
        <div className="container">
          <Reveal className="section-head center">
            <h2>What Will You Gain from This Course?</h2>
            <p>
              A 30-day practical learning experience. Learn essential digital marketing and website
              development skills through a structured, hands-on training program.
            </p>
          </Reveal>

          <div className="gains-learn">
            <Reveal className="gains-subhead">
              <h3>What You Will Learn</h3>
            </Reveal>
            <div className="gains-modules">
              {[
                {
                  title: "Google Ads",
                  icon: "google",
                  points: [
                    "Create and manage Google Search campaigns.",
                    "Understand keyword research and audience targeting.",
                    "Learn ad copywriting and campaign optimisation.",
                    "Track conversions and measure campaign performance.",
                  ],
                },
                {
                  title: "Meta Ads (Facebook & Instagram)",
                  icon: "meta",
                  points: [
                    "Set up Meta Business Manager and ad accounts.",
                    "Create Facebook and Instagram advertising campaigns.",
                    "Learn audience targeting and retargeting.",
                    "Understand lead generation, sales campaigns, and ad optimisation.",
                  ],
                },
                {
                  title: "Website Development",
                  icon: "web",
                  points: [
                    "Learn how to create professional websites.",
                    "Explore WordPress and AI-powered website development.",
                    "Understand website design, landing pages, and essential plugins.",
                    "Learn the basics of domain, hosting, and website launch.",
                  ],
                },
              ].map((module) => (
                <Reveal className="gains-module" key={module.title}>
                  <div className="gains-module-head">
                    <span className={`gains-module-icon gains-module-icon-${module.icon}`} aria-hidden="true">
                      {module.icon === "google" && (
                        <svg viewBox="0 0 24 24" width="22" height="22">
                          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                        </svg>
                      )}
                      {module.icon === "meta" && (
                        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                          <path
                            fill="#0081FB"
                            d="M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z"
                          />
                        </svg>
                      )}
                      {module.icon === "web" && (
                        <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
                          <rect x="3.5" y="5" width="17" height="13" rx="2.2" stroke="#4914d8" strokeWidth="1.8" />
                          <path d="M3.5 9h17" stroke="#4914d8" strokeWidth="1.8" />
                          <circle cx="6.4" cy="7" r="0.7" fill="#4914d8" />
                          <circle cx="8.4" cy="7" r="0.7" fill="#4914d8" />
                          <path d="M9.2 13.2 7.4 15l1.8 1.8M14.8 13.2l1.8 1.8-1.8 1.8" stroke="#4914d8" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="m12.3 12.6-1.1 5" stroke="#7547f5" strokeWidth="1.7" strokeLinecap="round" />
                        </svg>
                      )}
                    </span>
                    <h4>{module.title}</h4>
                  </div>
                  <ul>
                    {module.points.map((point) => (
                      <li key={point}>
                        <span className="gains-check" aria-hidden="true">
                          <svg viewBox="0 0 24 24" width="14" height="14" fill="none">
                            <path
                              d="m7.5 12.2 2.6 2.6 6.4-6.6"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="gains-extra">
            <Reveal className="gains-subhead">
              <h3>What Else Will You Gain?</h3>
            </Reveal>
            <ul className="gains-extra-list">
              {[
                {
                  title: "Live Practical Training",
                  text: "Learn through demonstrations and hands-on activities.",
                },
                {
                  title: "Real-World Projects",
                  text: "Practise creating campaigns and building websites.",
                },
                {
                  title: "Industry-Relevant Skills",
                  text: "Understand how digital marketing works in real businesses.",
                },
                {
                  title: "Portfolio Development",
                  text: "Build practical work you can showcase to potential clients or employers.",
                },
                {
                  title: "Freelancing Knowledge",
                  text: "Understand how to find clients, present services, and start working independently.",
                },
                {
                  title: "Career Preparation",
                  text: "Develop skills useful for internships, jobs, and business opportunities.",
                },
                {
                  title: "Certificate of Completion",
                  text: "Receive a certificate after completing the course requirements.",
                },
              ].map((item) => (
                <li className="gains-extra-item" key={item.title}>
                  <span className="gains-check gains-check-lg" aria-hidden="true">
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
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <Reveal className="gains-meta">
            {[
              { label: "Duration", value: "30 Days" },
              { label: "Learning Format", value: "Online Training" },
              { label: "Training Approach", value: "Practical, Project-Based" },
              { label: "Core Modules", value: "Google Ads, Meta Ads & Website Development" },
            ].map((item) => (
              <div className="gains-meta-item" key={item.label}>
                <strong>{item.label}</strong>
                <span>{item.value}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section mentors-section" id="mentors">
        <div className="container">
          <Reveal className="section-head center">
            <h2>Meet Your Mentors</h2>
            <p>Learn directly from experts. Build skills that businesses actually need.</p>
          </Reveal>

          <div className="mentors-grid">
            {[
              {
                name: "Mr. Sahaj Baveja",
                role: "Content Strategist & Digital Marketing Mentor",
                image: "/images/mentor-sahaj.webp",
                skills: [
                  "Content Planning & Strategy",
                  "Social Media Content Creation",
                  "Brand Positioning & Storytelling",
                  "Personal Branding",
                  "Content Marketing for Business Growth",
                ],
              },
              {
                name: "Mr. Arjun Malhotra",
                role: "Agency Founder & Meta Ads Expert",
                image: "/images/mentor-arjun.webp",
                skills: [
                  "Facebook & Instagram Ads",
                  "Meta Ads Campaign Management",
                  "Lead Generation & Performance Marketing",
                  "Scaling Businesses Through Paid Advertising",
                  "Agency Management & Client Handling",
                ],
              },
              {
                name: "Ms. Aanya Mehta",
                role: "Google Ads & Performance Marketing Expert",
                image: "/images/mentor-aanya.webp",
                skills: [
                  "Google Search Ads",
                  "Performance Max Campaigns",
                  "YouTube & Display Advertising",
                  "Google Analytics & Conversion Tracking",
                  "Paid Marketing Strategies",
                ],
              },
            ].map((mentor) => (
              <Reveal className="mentor" key={mentor.name}>
                <div className="mentor-photo">
                  <Image
                    src={mentor.image}
                    alt={mentor.name}
                    width={320}
                    height={320}
                    className="mentor-image"
                    quality={90}
                  />
                </div>
                <h3>{mentor.name}</h3>
                <p className="mentor-role">{mentor.role}</p>
                <ul className="mentor-skills">
                  {mentor.skills.map((skill) => (
                    <li key={skill}>
                      <span className="gains-check" aria-hidden="true">
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none">
                          <path
                            d="m7.5 12.2 2.6 2.6 6.4-6.6"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section testimonials-section" id="testimonials">
        <div className="container">
          <Reveal className="section-head center">
            <h2>Student Testimonials</h2>
            <p>Real feedback from learners who completed practical digital marketing training.</p>
          </Reveal>
          <Reveal>
            <TestimonialsSlider />
          </Reveal>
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
            <span className="eyebrow">Our Course</span>
            <h2>One Complete Program</h2>
            <p>
              Google Ads, Meta Ads and Website Development in a single practical course — unlock
              your student dashboard right after payment.
            </p>
          </Reveal>
          <Reveal as="article" className="course-card course-card-single">
            <span className="badge">Live Online · 1 year access</span>
            <h3>{siteConfig.course.name}</h3>
            <p>{siteConfig.course.description}</p>
            <div className="course-meta">
              <span>{siteConfig.course.duration}</span>
              <span>
                <span className="course-mrp">{formatPrice(siteConfig.course.mrp)}</span>{" "}
                <span className="price">{formatPrice(siteConfig.course.price)}</span>
              </span>
            </div>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              <Link className="btn btn-primary" href="/checkout/">
                Enroll now
              </Link>
              <Link className="btn btn-secondary" href="/courses/">
                View details
              </Link>
            </div>
          </Reveal>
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
                <p>Enrol now, or sign in if you already purchased the course.</p>
              </div>
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                <Link className="btn btn-light" href="/checkout/">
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
