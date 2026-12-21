"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const testimonials = [
  {
    name: "Mr. Rahul Sharma",
    quote:
      "Honestly I was new to Google Ads but the practical classes made everything easy to understand and now I feel much more confident",
    image: "/images/students/01.webp",
  },
  {
    name: "Mr. Arjun Mehta",
    quote:
      "Really enjoyed the 30 days of learning, especially creating campaigns and understanding how ads actually work for businesses",
    image: "/images/students/02.webp",
  },
  {
    name: "Mr. Kunal Verma",
    quote:
      "I joined mainly for website development but ended up learning a lot about digital marketing too, the AI tools were really helpful",
    image: "/images/students/03.webp",
  },
  {
    name: "Mr. Mohit Singh",
    quote:
      "Good learning experience with simple explanations and practical examples, I finally understand how digital marketing works",
    image: "/images/students/04.webp",
  },
  {
    name: "Mr. Aditya Jain",
    quote:
      "The best part was learning how to generate leads through ads, the course gave me a much better understanding of online business",
    image: "/images/students/05.webp",
  },
  {
    name: "Mr. Rohan Agarwal",
    quote:
      "I always wanted to learn website development and this course helped me understand and how to build a website from scratch",
    image: "/images/students/06.webp",
  },
  {
    name: "Mr. Aman Gupta",
    quote:
      "All three modules were useful and I liked how everything was explained step by step instead of just giving theory",
    image: "/images/students/07.webp",
  },
  {
    name: "Ms. Priya Sharma",
    quote:
      "Being a beginner I was a little nervous but the sessions were easy to follow and I really enjoyed the practical learning",
    image: "/images/students/08.webp",
  },
  {
    name: "Ms. Neha Kapoor",
    quote:
      "Now I have a better idea of how to run ads and create websites, it was a really useful learning experience",
    image: "/images/students/09.webp",
  },
] as const;

export default function TestimonialsSlider() {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, 5500);
    return () => window.clearInterval(id);
  }, [total]);

  function go(next: number) {
    setIndex((next + total) % total);
  }

  const current = testimonials[index];

  return (
    <div className="testimonials-layout">
      <div className="testimonials-copy">
        <div className="testimonial-card" key={current.name}>
          <span className="testimonial-quote-mark" aria-hidden="true">
            “
          </span>
          <p className="testimonial-quote">{current.quote}</p>
          <strong className="testimonial-name">{current.name}</strong>
          <span className="testimonial-tag">Student · Teach Me Marketing</span>
        </div>

        <div className="testimonials-controls">
          <button
            type="button"
            className="testimonials-nav"
            aria-label="Previous testimonial"
            onClick={() => go(index - 1)}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
              <path d="M15 6 9 12l6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <div className="testimonials-dots" role="tablist" aria-label="Testimonials">
            {testimonials.map((item, i) => (
              <button
                key={item.name}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Show testimonial ${i + 1}`}
                className={`testimonials-dot${i === index ? " is-active" : ""}`}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
          <button
            type="button"
            className="testimonials-nav"
            aria-label="Next testimonial"
            onClick={() => go(index + 1)}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
              <path d="m9 6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <div className="testimonials-media">
        <div className="testimonials-media-frame">
          {testimonials.map((item, i) => (
            <div
              key={item.image}
              className={`testimonials-slide${i === index ? " is-active" : ""}`}
              aria-hidden={i !== index}
            >
              <Image
                src={item.image}
                alt={`${item.name} with course completion certificate`}
                width={720}
                height={900}
                className="testimonials-image"
                quality={90}
                priority={i === 0}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
