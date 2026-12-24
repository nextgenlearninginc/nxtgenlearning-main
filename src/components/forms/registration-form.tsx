"use client";

import * as React from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Field,
  FieldError,
  SubmitError,
  focusFirstError,
} from "@/components/forms/field";
import { submitRegistration } from "@/lib/services";
import { siteConfig } from "@/lib/site";
import type { RegistrationPayload } from "@/types";

const GRADES = [
  "Kindergarten",
  "Grade 1",
  "Grade 2",
  "Grade 3",
  "Grade 4",
  "Grade 5",
  "Grade 6",
  "Grade 7",
  "Grade 8",
];

const empty: RegistrationPayload = {
  parentName: "",
  email: "",
  studentFirstName: "",
  studentGrade: "",
  agreed: false,
};

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

export function RegistrationForm() {
  const [form, setForm] = React.useState<RegistrationPayload>(empty);
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [status, setStatus] = React.useState<"idle" | "submitting" | "success">("idle");
  const [serverError, setServerError] = React.useState("");

  const set = <K extends keyof RegistrationPayload>(
    key: K,
    value: RegistrationPayload[K]
  ) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors(({ [key as string]: _cleared, ...rest }) => rest);
  };

  function validate(): boolean {
    const e: Record<string, string> = {};
    if (!form.parentName.trim()) e.parentName = "Enter your name";
    if (!form.email.trim()) e.email = "Enter your email";
    else if (!emailOk(form.email))
      e.email = "Check your email. It should look like name@example.com";
    if (!form.studentFirstName.trim())
      e.studentFirstName = "Enter your child's first name";
    if (!form.studentGrade) e.studentGrade = "Choose a grade";
    if (!form.agreed) e.agreed = "Tick the box to continue";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(evt: React.FormEvent<HTMLFormElement>) {
    evt.preventDefault();
    const el = evt.currentTarget;
    setServerError("");
    if (!validate()) return focusFirstError(el);
    setStatus("submitting");
    const res = await submitRegistration({ ...form, email: form.email.trim() });
    if (res.ok) {
      setStatus("success");
      window.scrollTo({ top: 0 });
    } else {
      setServerError(res.error);
      setStatus("idle");
    }
  }

  if (status === "success") {
    return (
      <div className="max-w-3xl" role="status">
        <h1 className="font-display text-5xl font-extrabold leading-none tracking-[-0.02em] sm:text-7xl">
          {form.studentFirstName.trim()} is signed up
        </h1>
        <p className="mt-6 max-w-[54ch] text-xl">
          Thanks, {form.parentName.trim().split(" ")[0]}. Within 1 to 2 days
          we&apos;ll email <strong className="font-semibold">{form.email.trim()}</strong>{" "}
          with a few times for the first lesson. We&apos;ll also ask which
          subject to focus on.
        </p>
        <p className="mt-4 max-w-[54ch] text-muted-foreground">
          If you don&apos;t see it, check your spam folder or write to{" "}
          <a href={`mailto:${siteConfig.email}`} className="link">
            {siteConfig.email}
          </a>
          .
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href="/faq">Read common questions</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/">Back to the homepage</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
      <div>
        <h1 className="font-display text-[2.75rem] font-extrabold leading-none tracking-[-0.02em] sm:text-6xl">
          Sign up your child
        </h1>
        <p className="mt-4 max-w-[42ch] text-lg text-muted-foreground sm:mt-6 sm:text-xl">
          Five quick things, about a minute. It&apos;s free and stays free.
        </p>
        <div className="mt-10 hidden max-w-[44ch] border-t-2 border-foreground pt-5 lg:block">
          <h2 className="font-display text-2xl font-bold">What happens next</h2>
          <p className="mt-2 text-lg text-muted-foreground">
            We email you within 1 to 2 days to ask what your child needs and
            set a time for the first lesson. Nothing is booked until you agree
            to it.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="grid max-w-xl gap-5">
        <Field
          label="Your name"
          id="parentName"
          value={form.parentName}
          onChange={(v) => set("parentName", v)}
          error={errors.parentName}
          autoComplete="name"
        />
        <Field
          label="Your email"
          id="email"
          type="email"
          inputMode="email"
          value={form.email}
          onChange={(v) => set("email", v)}
          error={errors.email}
          autoComplete="email"
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Child's first name"
            id="studentFirstName"
            value={form.studentFirstName}
            onChange={(v) => set("studentFirstName", v)}
            error={errors.studentFirstName}
            autoComplete="off"
          />
          <div className="space-y-1.5">
            <Label htmlFor="studentGrade">Child&apos;s grade</Label>
            <Select
              value={form.studentGrade}
              onValueChange={(v) => set("studentGrade", v)}
            >
              <SelectTrigger
                id="studentGrade"
                aria-invalid={Boolean(errors.studentGrade)}
                aria-describedby={errors.studentGrade ? "studentGrade-error" : undefined}
              >
                <SelectValue placeholder="Choose a grade" />
              </SelectTrigger>
              <SelectContent>
                {GRADES.map((g) => (
                  <SelectItem key={g} value={g}>
                    {g}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.studentGrade ? (
              <FieldError id="studentGrade-error">{errors.studentGrade}</FieldError>
            ) : null}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-start gap-3 py-1">
            <Checkbox
              id="agreed"
              checked={form.agreed}
              onCheckedChange={(v) => set("agreed", Boolean(v))}
              aria-invalid={Boolean(errors.agreed)}
              aria-describedby={errors.agreed ? "agreed-error" : undefined}
              className="mt-0.5 h-6 w-6 aria-[invalid=true]:border-destructive"
            />
            <label htmlFor="agreed" className="cursor-pointer">
              I&apos;m this child&apos;s parent or guardian, and I agree to the{" "}
              <Link href="/terms" target="_blank" className="link">
                terms
              </Link>{" "}
              and{" "}
              <Link href="/privacy" target="_blank" className="link">
                privacy policy
              </Link>
              .
            </label>
          </div>
          {errors.agreed ? <FieldError id="agreed-error">{errors.agreed}</FieldError> : null}
        </div>

        {serverError ? <SubmitError message={serverError} email={siteConfig.email} /> : null}

        <Button type="submit" size="lg" className="w-full" disabled={status === "submitting"}>
          {status === "submitting" ? (
            <>
              <Loader2 className="animate-spin" />
              Signing up
            </>
          ) : (
            "Sign up free"
          )}
        </Button>
      </form>
    </div>
  );
}
