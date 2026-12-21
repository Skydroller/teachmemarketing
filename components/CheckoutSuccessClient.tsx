"use client";

import { useEffect, useState } from "react";

type Creds = { email: string; password: string };

export default function CheckoutSuccessClient() {
  const [creds, setCreds] = useState<Creds | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("tmm-checkout-credentials");
      if (!raw) return;
      const parsed = JSON.parse(raw) as Creds;
      if (parsed?.email && parsed?.password) {
        setCreds(parsed);
      }
      sessionStorage.removeItem("tmm-checkout-credentials");
    } catch {
      // ignore
    }
  }, []);

  if (!creds) return null;

  return (
    <div className="checkout-creds">
      <strong>Your login details</strong>
      <p>
        Email: <code>{creds.email}</code>
        <br />
        Password: <code>{creds.password}</code>
      </p>
      <span>Save these securely. You can also find them in your email.</span>
    </div>
  );
}
