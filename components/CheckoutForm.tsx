"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { formatPrice, siteConfig } from "@/lib/config";

type FormState = {
  fullName: string;
  email: string;
  mobile: string;
};

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

function loadRazorpayScript() {
  return new Promise<boolean>((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function CheckoutForm() {
  const router = useRouter();
  const course = siteConfig.course;
  const [form, setForm] = useState<FormState>({
    fullName: "",
    email: "",
    mobile: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    void loadRazorpayScript();
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const supabase = createClient();
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!user || cancelled) return;

        const { data: profile } = await supabase
          .from("profiles")
          .select("full_name, mobile")
          .eq("id", user.id)
          .maybeSingle();

        if (cancelled) return;
        setForm((prev) => ({
          fullName:
            profile?.full_name ||
            (user.user_metadata?.full_name as string | undefined) ||
            prev.fullName,
          email: user.email || prev.email,
          mobile:
            profile?.mobile ||
            (user.user_metadata?.mobile as string | undefined) ||
            prev.mobile,
        }));
      } catch {
        // Prefill is optional
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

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
      const ready = await loadRazorpayScript();
      if (!ready || !window.Razorpay) {
        setStatus({ type: "error", text: "Could not load Razorpay. Please refresh and try again." });
        setPending(false);
        return;
      }

      const res = await fetch("/api/checkout/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          mobile: form.mobile.trim().replace(/\s+/g, ""),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({ type: "error", text: data.error || "Could not start payment." });
        setPending(false);
        return;
      }

      const rzp = new window.Razorpay({
        key: data.keyId,
        amount: data.amount,
        currency: data.currency,
        name: siteConfig.brand,
        description: data.courseName,
        order_id: data.orderId,
        prefill: {
          name: data.customer.fullName,
          email: data.customer.email,
          contact: data.customer.mobile,
        },
        theme: { color: "#4914d8" },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          try {
            const verifyRes = await fetch("/api/checkout/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(response),
            });
            const verifyData = await verifyRes.json();
            if (!verifyRes.ok) {
              setStatus({
                type: "error",
                text: verifyData.error || "Payment received, but login setup failed.",
              });
              setPending(false);
              return;
            }

            if (verifyData.email && verifyData.password) {
              const supabase = createClient();
              const { error: signInError } = await supabase.auth.signInWithPassword({
                email: verifyData.email,
                password: verifyData.password,
              });
              if (signInError) {
                sessionStorage.setItem(
                  "tmm-checkout-credentials",
                  JSON.stringify({
                    email: verifyData.email,
                    password: verifyData.password,
                  })
                );
                router.push("/checkout/success/?manual=1");
                return;
              }
              router.push("/checkout/success/");
              return;
            }

            // Existing account — payment granted access; send them to login/dashboard
            router.push(verifyData.isNewAccount === false ? "/login/?enrolled=1" : "/checkout/success/");
          } catch {
            setStatus({
              type: "error",
              text: "Payment may have succeeded. Check your email or contact support.",
            });
            setPending(false);
          }
        },
        modal: {
          ondismiss: () => {
            setPending(false);
            setStatus({ type: "error", text: "Payment cancelled. You can try again anytime." });
          },
        },
      });

      rzp.open();
    } catch {
      setStatus({ type: "error", text: "Something went wrong. Please try again." });
      setPending(false);
    }
  }

  return (
    <form className="checkout-form" onSubmit={onSubmit} noValidate>
      <div className="checkout-field">
        <label htmlFor="fullName">Full name</label>
        <input
          id="fullName"
          name="fullName"
          autoComplete="name"
          placeholder="Enter your name"
          value={form.fullName}
          onChange={(e) => update("fullName", e.target.value)}
          aria-invalid={Boolean(errors.fullName)}
        />
        {errors.fullName ? <span className="field-error">{errors.fullName}</span> : null}
      </div>

      <div className="checkout-field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Enter your email"
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
          aria-invalid={Boolean(errors.email)}
        />
        {errors.email ? <span className="field-error">{errors.email}</span> : null}
      </div>

      <div className="checkout-field">
        <label htmlFor="mobile">Phone</label>
        <div className="checkout-phone">
          <span className="checkout-dial" aria-hidden="true">
            IN +91
          </span>
          <input
            id="mobile"
            name="mobile"
            inputMode="numeric"
            autoComplete="tel"
            placeholder="Enter your phone"
            value={form.mobile}
            onChange={(e) => update("mobile", e.target.value.replace(/[^\d]/g, "").slice(0, 10))}
            aria-invalid={Boolean(errors.mobile)}
          />
        </div>
        {errors.mobile ? <span className="field-error">{errors.mobile}</span> : null}
      </div>

      {status ? (
        <p className={`form-message show ${status.type}`} role="alert">
          {status.text}
        </p>
      ) : null}

      <button className="btn btn-enroll btn-reflect checkout-pay" type="submit" disabled={pending}>
        {pending ? "Processing…" : `Pay ${formatPrice(course.price)}`}
      </button>

      <p className="checkout-secure">
        Secure payment via Razorpay. Course access unlocks in your dashboard after payment.
      </p>
    </form>
  );
}
