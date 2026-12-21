"use client";

import { useState } from "react";

const faqs = [
  {
    q: "What is Teach Me Marketing?",
    a: "Teach Me Marketing offers practical training in Google Ads, Meta Ads, and Website Development.",
  },
  {
    q: "How long is the course?",
    a: "The course is designed as a 30-day learning program.",
  },
  {
    q: "Is the course conducted online?",
    a: "Yes, all training sessions are conducted online.",
  },
  {
    q: "Do I need prior experience in digital marketing?",
    a: "No, beginners can join and learn from the basics.",
  },
  {
    q: "What will I learn during the course?",
    a: "You will learn Google Ads, Facebook and Instagram Ads, WordPress, AI-powered website creation, and practical marketing skills.",
  },
  {
    q: "Will I get practical training?",
    a: "Yes, the course includes practical demonstrations, assignments, and project-based learning.",
  },
  {
    q: "Will I receive a certificate after completing the course?",
    a: "Yes, students who fulfil the course completion requirements will receive a certificate.",
  },
  {
    q: "Who can join this course?",
    a: "College students, graduates, job seekers, career switchers, aspiring freelancers, and business owners can join.",
  },
] as const;

export default function FaqAccordion() {
  const [open, setOpen] = useState(0);

  return (
    <div className="faq-list">
      {faqs.map((item, index) => {
        const isOpen = open === index;
        return (
          <div className={`faq-item${isOpen ? " is-open" : ""}`} key={item.q}>
            <button
              type="button"
              className="faq-trigger"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : index)}
            >
              <span>
                {index + 1}. {item.q}
              </span>
              <span className="faq-icon" aria-hidden="true">
                {isOpen ? "−" : "+"}
              </span>
            </button>
            <div className="faq-panel" hidden={!isOpen}>
              <p>{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
