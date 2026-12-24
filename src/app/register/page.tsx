import type { Metadata } from "next";
import { RegistrationForm } from "@/components/forms/registration-form";

export const metadata: Metadata = {
  title: "Sign Up",
  description:
    "Sign up for free online Math and English tutoring with NextGen Learning. It takes about a minute.",
};

export default function RegisterPage() {
  return (
    <section className="py-10 sm:py-16">
      <div className="container">
        <RegistrationForm />
      </div>
    </section>
  );
}
