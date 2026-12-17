import type { Metadata } from "next";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Teach Me Marketing is an online learning institute focused on practical digital marketing and website development education.",
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Who We Are</span>
          <h1>About Teach Me Marketing</h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="prose">
            <p>
              Teach Me Marketing is an online learning institute focused on practical digital
              marketing and website development education.
            </p>
            <p>
              Our goal is to make industry-relevant digital skills accessible through structured,
              live online training.
            </p>
            <p>
              We focus on practical knowledge that students, professionals and business owners can
              apply in real-world situations.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <Reveal className="section-head center">
            <span className="eyebrow">What We Teach</span>
            <h2>Skills for the Digital World</h2>
          </Reveal>
          <div className="skill-grid">
            <Reveal as="article" className="skill-block">
              <h3>Google Ads</h3>
              <p>Search advertising, campaign management and optimisation.</p>
            </Reveal>
            <Reveal as="article" className="skill-block">
              <h3>Meta Ads</h3>
              <p>Facebook and Instagram advertising and performance marketing.</p>
            </Reveal>
            <Reveal as="article" className="skill-block">
              <h3>AI Website Development</h3>
              <p>Building modern websites using AI-powered tools.</p>
            </Reveal>
          </div>
          <Reveal>
            <p
              style={{
                textAlign: "center",
                marginTop: "2rem",
                maxWidth: "40rem",
                marginInline: "auto",
              }}
            >
              Our learning approach combines concepts, demonstrations and practical exercises.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="mission-panel">
            <span className="eyebrow" style={{ color: "#eae7ff" }}>
              Our Mission
            </span>
            <h2>We believe practical skills create opportunities.</h2>
            <p>
              Our mission is to help students, entrepreneurs and working professionals understand
              digital marketing and use modern technology confidently.
            </p>
            <p>
              At Teach Me Marketing, we aim to make learning simple, practical and accessible from
              anywhere.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
