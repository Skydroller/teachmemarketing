"use client";

import { useState, type FormEvent } from "react";
import { siteConfig } from "@/lib/config";

type FormState = {
  fullName: string;
  email: string;
  mobile: string;
  course: string;
  message: string;
  company: string;
};

const initial: FormState = {
  fullName: "",
  email: "",
  mobile: "",
  course: "",
  message: "",
  company: "",
};

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [pending, setPending] = useState(false);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function validate() {
    const next: Partial<Record<keyof FormState, string>> = {};

    if (form.company) return { spam: true as const, ok: false as const, next };

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!/^[6-9]\d{9}$/.test(form.mobile.replace(/\s+/g, ""))) {
      next.mobile = "Enter a valid 10-digit Indian mobile number.";
    }
    if (!form.course) {
      next.course = "Please select a course.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = "Please share a short message (at least 10 characters).";
    }

    return { spam: false as const, ok: Object.keys(next).length === 0, next };
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus(null);
    const result = validate();
    setErrors(result.next);
    if (result.spam) return;
    if (!result.ok) {
      setStatus({
        type: "error",
        text: "Please fix the highlighted fields and try again.",
      });
      return;
    }

    setPending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          mobile: form.mobile.trim().replace(/\s+/g, ""),
          course: form.course,
          message: form.message.trim(),
          company: form.company,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(
          data.error ||
            `Enquiry could not be delivered. Please email ${siteConfig.email} directly.`
        );
      }

      setForm(initial);
      setErrors({});
      setStatus({
        type: "success",
        text: data.message || "Thank you. Your enquiry has been sent.",
      });
    } catch (err) {
      setStatus({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : `Enquiry could not be delivered. Please email ${siteConfig.email} directly.`,
      });
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="form-grid" onSubmit={onSubmit} noValidate>
      <div className="hp" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input
          id="company"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          value={form.company}
          onChange={(e) => update("company", e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="fullName">Full Name</label>
        <input
          id="fullName"
          name="fullName"
          type="text"
          required
          autoComplete="name"
          className={errors.fullName ? "invalid" : undefined}
          value={form.fullName}
          onChange={(e) => update("fullName", e.target.value)}
        />
        {errors.fullName ? <div className="field-error show">{errors.fullName}</div> : null}
      </div>

      <div className="form-row">
        <div>
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={errors.email ? "invalid" : undefined}
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
          />
          {errors.email ? <div className="field-error show">{errors.email}</div> : null}
        </div>
        <div>
          <label htmlFor="mobile">Mobile Number</label>
          <input
            id="mobile"
            name="mobile"
            type="tel"
            required
            inputMode="numeric"
            autoComplete="tel"
            placeholder="10-digit mobile"
            className={errors.mobile ? "invalid" : undefined}
            value={form.mobile}
            onChange={(e) => update("mobile", e.target.value)}
          />
          {errors.mobile ? <div className="field-error show">{errors.mobile}</div> : null}
        </div>
      </div>

      <div>
        <label htmlFor="course">Course Interested In</label>
        <select
          id="course"
          name="course"
          required
          className={errors.course ? "invalid" : undefined}
          value={form.course}
          onChange={(e) => update("course", e.target.value)}
        >
          <option value="">Select a course</option>
          {siteConfig.courses.map((course) => (
            <option key={course.id} value={course.name}>
              {course.name}
            </option>
          ))}
        </select>
        {errors.course ? <div className="field-error show">{errors.course}</div> : null}
      </div>

      <div>
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          required
          className={errors.message ? "invalid" : undefined}
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
        />
        {errors.message ? <div className="field-error show">{errors.message}</div> : null}
      </div>

      {status ? (
        <div className={`form-message show ${status.type}`} role="status" aria-live="polite">
          {status.text}
        </div>
      ) : null}

      <button className="btn btn-primary" type="submit" disabled={pending}>
        {pending ? "Sending…" : "Submit Enquiry"}
      </button>
    </form>
  );
}
