import type { Metadata } from "next";
import SignupForm from "@/components/SignupForm";

export const metadata: Metadata = {
  title: "Sign up",
  description: "Create your Teach Me Marketing account, then continue to checkout.",
};

export default function SignupPage() {
  return (
    <div className="auth-card">
      <h1>First things first…</h1>
      <p className="auth-lead">
        Create your student account. Next you&apos;ll complete payment and unlock the course.
      </p>
      <SignupForm />
    </div>
  );
}
