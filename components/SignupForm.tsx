"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

function normalizeIndianMobile(value: string) {
  const digits = value.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits;
}

export default function SignupForm() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);

    const mobile = normalizeIndianMobile(phone);
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      setError("Enter a valid 10-digit Indian mobile number.");
      return;
    }

    setPending(true);

    try {
      const supabase = createClient();
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: fullName.trim(),
            mobile,
            phone: `+91${mobile}`,
          },
        },
      });

      if (signUpError) {
        setError(signUpError.message);
        return;
      }

      if (data.user) {
        // Keep profiles.mobile in sync when session exists (email confirm may be off)
        if (data.session) {
          await supabase
            .from("profiles")
            .update({ full_name: fullName.trim(), mobile })
            .eq("id", data.user.id);

          router.replace("/dashboard");
          router.refresh();
          return;
        }
      }

      setMessage("Account created. Check your email to confirm, then sign in.");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to sign up. Check your Supabase configuration."
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="form-grid" onSubmit={onSubmit}>
      <div>
        <label htmlFor="fullName">Full name</label>
        <input
          id="fullName"
          type="text"
          autoComplete="name"
          required
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Your full name"
        />
      </div>

      <div>
        <label htmlFor="phone">Phone number</label>
        <div className="phone-field">
          <span className="phone-prefix" aria-hidden="true">
            +91
          </span>
          <input
            id="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            required
            maxLength={10}
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
            placeholder="10-digit mobile"
            aria-describedby="phone-help"
          />
        </div>
        <p id="phone-help" className="field-hint">
          We&apos;ll use this for enrolment and class updates.
        </p>
      </div>

      <div>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
        />
      </div>

      <div>
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="At least 8 characters"
        />
      </div>

      {error ? (
        <div className="form-message error show" role="alert">
          {error}
        </div>
      ) : null}
      {message ? (
        <div className="form-message success show" role="status">
          {message}
        </div>
      ) : null}

      <button className="btn btn-primary" type="submit" disabled={pending}>
        {pending ? "Creating account…" : "Create account"}
      </button>

      <p style={{ margin: 0, fontSize: "0.92rem" }}>
        Prefer checkout first? <Link href="/checkout/">Enrol now</Link>
        {" · "}
        Already enrolled? <Link href="/login">Sign in</Link>
      </p>
    </form>
  );
}
