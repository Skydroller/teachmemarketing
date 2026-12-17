import type { Metadata } from "next";
import SignupForm from "@/components/SignupForm";

export const metadata: Metadata = {
  title: "Create Student Account",
  description: "Create your Teach Me Marketing student account.",
};

export default function SignupPage() {
  return (
    <section className="section section-alt" style={{ minHeight: "70vh" }}>
      <div className="container" style={{ maxWidth: 480 }}>
        <div className="form-card">
          <span className="eyebrow">Students</span>
          <h1 style={{ fontSize: "1.8rem" }}>Create account</h1>
          <p>Sign up with your name, phone number and email to access purchased courses.</p>
          <SignupForm />
        </div>
      </div>
    </section>
  );
}
