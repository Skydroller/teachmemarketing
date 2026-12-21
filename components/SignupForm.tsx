"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

type FormState = {
  fullName: string;
  email: string;
  mobile: string;
  password: string;
  acceptedTerms: boolean;
  marketingOptIn: boolean;
};

const initial: FormState = {
  fullName: "",
  email: "",
  mobile: "",
  password: "",
  acceptedTerms: false,
  marketingOptIn: false,
};

export default function SignupForm() {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [pending, setPending] = useState(false);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function validate() {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!/^[6-9]\d{9}$/.test(form.mobile.replace(/\s+/g, ""))) {
      next.mobile = "Enter a valid 10-digit Indian mobile number.";
    }
    if (form.password.length < 8) {
      next.password = "Password must be at least 8 characters.";
    }
    if (!form.acceptedTerms) {
      next.acceptedTerms = "Please accept the terms to continue.";
    }
    return { ok: Object.keys(next).length === 0, next };
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus(null);
    const result = validate();
    setErrors(result.next);
    if (!result.ok) {
      setStatus({ type: "error", text: "Please fix the highlighted fields and try again." });
      return;
    }

    setPending(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          mobile: form.mobile.trim().replace(/\s+/g, ""),
          password: form.password,
          acceptedTerms: form.acceptedTerms,
          marketingOptIn: form.marketingOptIn,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({ type: "error", text: data.error || "Could not create your account." });
        setPending(false);
        return;
      }

      const supabase = createClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: form.password,
      });

      if (signInError) {
        setStatus({
          type: "error",
          text: "Account created. Please log in, then continue to checkout.",
        });
        router.push("/login/?next=/checkout/");
        return;
      }

      router.replace("/checkout/");
      router.refresh();
    } catch {
      setStatus({ type: "error", text: "Something went wrong. Please try again." });
      setPending(false);
    }
  }

  return (
    <form className="form-grid signup-form" onSubmit={onSubmit} noValidate>
      <div>
        <label htmlFor="fullName">Name</label>
        <input
          id="fullName"
          name="fullName"
          autoComplete="name"
          placeholder="Enter your name"
          className={errors.fullName ? "invalid" : undefined}
          value={form.fullName}
          onChange={(e) => update("fullName", e.target.value)}
        />
        {errors.fullName ? <div className="field-error show">{errors.fullName}</div> : null}
      </div>

      <div>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          className={errors.email ? "invalid" : undefined}
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
        />
        {errors.email ? <div className="field-error show">{errors.email}</div> : null}
      </div>

      <div>
        <label htmlFor="mobile">Mobile number</label>
        <div className="checkout-phone">
          <span className="checkout-dial" aria-hidden="true">
            IN +91
          </span>
          <input
            id="mobile"
            name="mobile"
            inputMode="numeric"
            autoComplete="tel"
            placeholder="Enter phone number"
            className={errors.mobile ? "invalid" : undefined}
            value={form.mobile}
            onChange={(e) => update("mobile", e.target.value.replace(/[^\d]/g, "").slice(0, 10))}
          />
        </div>
        {errors.mobile ? <div className="field-error show">{errors.mobile}</div> : null}
      </div>

      <div>
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          placeholder="At least 8 characters"
          className={errors.password ? "invalid" : undefined}
          value={form.password}
          onChange={(e) => update("password", e.target.value)}
        />
        {errors.password ? <div className="field-error show">{errors.password}</div> : null}
      </div>

      <div className="signup-checks">
        <label className="signup-check">
          <input
            type="checkbox"
            checked={form.acceptedTerms}
            onChange={(e) => update("acceptedTerms", e.target.checked)}
          />
          <span>
            I have read and agree to the{" "}
            <Link href="/terms-and-conditions/">Terms of Service</Link> and{" "}
            <Link href="/privacy-policy/">Privacy Policy</Link>.
          </span>
        </label>
        {errors.acceptedTerms ? <div className="field-error show">{errors.acceptedTerms}</div> : null}

        <label className="signup-check">
          <input
            type="checkbox"
            checked={form.marketingOptIn}
            onChange={(e) => update("marketingOptIn", e.target.checked)}
          />
          <span>
            I agree to receive product updates, newsletters, and promotional communications by
            email. I understand I can unsubscribe at any time.
          </span>
        </label>
      </div>

      {status ? (
        <div className={`form-message show ${status.type}`} role="alert">
          {status.text}
        </div>
      ) : null}

      <button className="btn btn-primary signup-submit" type="submit" disabled={pending}>
        {pending ? "Creating account…" : "Get started"}
      </button>

      <p className="signup-login-link">
        Already have an account? <Link href="/login/?next=/checkout/">Log in</Link>
      </p>
    </form>
  );
}
