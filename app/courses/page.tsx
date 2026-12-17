import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { formatPrice, siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Courses & Pricing",
  description:
    "Explore Google Ads, Meta Ads and AI Website Development courses with live online training.",
};

const formatItems = [
  { label: "Mode", value: siteConfig.format.mode },
  { label: "Duration", value: siteConfig.format.duration },
  { label: "Class Duration", value: siteConfig.format.classDuration },
  { label: "Schedule", value: siteConfig.format.schedule },
  { label: "Language", value: siteConfig.format.language },
  { label: "Training", value: "Practical Demonstrations" },
  { label: "Practice", value: "Assignments" },
  { label: "Recording Access", value: siteConfig.format.recordingAccess },
  { label: "Certificate", value: siteConfig.format.certificate },
];

export default function CoursesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Courses</span>
          <h1>Explore Our Courses</h1>
          <p className="meta">
            Choose the right learning program and develop practical skills for the digital world.
            Every purchase includes 1-year video access in your student dashboard.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {siteConfig.courses.map((course) => (
            <Reveal as="article" className="course-detail" key={course.id} id={course.id}>
              <div className="course-detail-top">
                <div>
                  <span
                    className="badge"
                    style={{
                      background: "var(--lavender)",
                      color: "var(--violet)",
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      padding: "0.35rem 0.7rem",
                      borderRadius: 999,
                    }}
                  >
                    {course.mode}
                  </span>
                  <h2 style={{ marginTop: "0.75rem" }}>{course.name}</h2>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div
                    className="price"
                    style={{ fontSize: "1.6rem", fontWeight: 800, color: "var(--violet)" }}
                  >
                    {formatPrice(course.price)}
                  </div>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
                    {course.duration} · {course.mode}
                  </div>
                </div>
              </div>
              <h3>Course curriculum</h3>
              <ul>
                {course.curriculum.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <Reveal className="section-head center">
            <span className="eyebrow">Course Format</span>
            <h2>How Learning Works</h2>
          </Reveal>
          <div className="format-grid">
            {formatItems.map((item) => (
              <Reveal className="format-item" key={item.label}>
                <strong>{item.label}</strong>
                <span>{item.value}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head center">
            <span className="eyebrow">Enrolment</span>
            <h2>Start Learning Today</h2>
          </Reveal>
          <div className="steps">
            {[
              "Select your course.",
              "Complete the payment through the secure payment gateway.",
              "Receive your enrolment confirmation.",
              "Get your class schedule and joining instructions.",
            ].map((step) => (
              <Reveal className="step" key={step}>
                <p>{step}</p>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
              <Link className="btn btn-primary" href="/contact-us/">
                Enrol Now
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
