import type { Metadata } from "next";
import { Suspense } from "react";
import LoginForm from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "Student Login",
  description: "Sign in to access your Teach Me Marketing courses.",
};

export default function LoginPage() {
  return (
    <div className="auth-card">
      <h1>Welcome back</h1>
      <p className="auth-lead">Sign in to open your student dashboard and course videos.</p>
      <Suspense fallback={<p>Loading…</p>}>
        <LoginForm />
      </Suspense>
    </div>
  );
}
