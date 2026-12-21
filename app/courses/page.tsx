import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { formatPrice, siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Course & Pricing",
  description: siteConfig.course.description,
};

const formatItems = [
  { label: "Mode", value: siteConfig.format.mode },
  { label: "Duration", value: siteConfig.format.duration },
  { label: "Class Duration", value: siteConfig.format.classDuration },
  { label: "Schedule", value: siteConfig.format.schedule },
  { label: "Language", value: siteConfig.format.language },
  { label: "Training", value: "Practical Demonstrations" },
  { label: "Practice", value: "Assignments" },
  { label: "Dashboard Access", value: siteConfig.format.recordingAccess },
  { label: "Certificate", value: siteConfig.format.certificate },
];

export default function CoursesPage() {
  const course = siteConfig.course;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Course</span>
          <h1>{course.name}</h1>
          <p className="meta">{course.description}</p>
          <div className="course-hero-price">
            <span className="course-hero-mrp">{formatPrice(course.mrp)}</span>
            <strong>{formatPrice(course.price)}</strong>
            <span>
              {course.duration} · {course.mode}
            </span>
          </div>
          <Link className="btn btn-enroll btn-reflect" href="/checkout/" style={{ marginTop: "1.25rem" }}>
            Enroll now
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal as="article" className="course-detail" id={course.id}>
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
                <h2 style={{ marginTop: "0.75rem" }}>Course curriculum</h2>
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
            <ul>
              {course.curriculum.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div style={{ marginTop: "1.5rem" }}>
              <Link className="btn btn-primary" href="/checkout/">
                Proceed to checkout
              </Link>
            </div>
          </Reveal>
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
              "Enter your name, email and phone on our checkout page.",
              "Complete secure payment with Razorpay.",
              "Get your student login automatically after payment.",
              "Open your dashboard and start learning.",
            ].map((step) => (
              <Reveal className="step" key={step}>
                <p>{step}</p>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
              <Link className="btn btn-primary" href="/checkout/">
                Enrol Now
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
