"use client";

import * as React from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldError,
  SubmitError,
  focusFirstError,
} from "@/components/forms/field";
import { submitVolunteer } from "@/lib/services";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";
import type { VolunteerPayload } from "@/types";

const SUBJECTS = ["Math", "English"];

const empty: VolunteerPayload = {
  fullName: "",
  age: "",
  school: "",
  university: "",
  grade: "",
  subjects: [],
  experience: "",
  availability: "",
  motivation: "",
  // There is no file storage yet, so the form doesn't offer an upload.
  // Applicants are asked to bring a resume to the follow-up email instead.
  resumeFileName: "",
};

export function VolunteerForm() {
  const [form, setForm] = React.useState<VolunteerPayload>(empty);
  const [email, setEmail] = React.useState("");
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [status, setStatus] = React.useState<"idle" | "submitting" | "success">("idle");
  const [serverError, setServerError] = React.useState("");
  const top = React.useRef<HTMLDivElement>(null);

  const clear = (key: string) =>
    setErrors(({ [key]: _cleared, ...rest }) => rest);

  const set = <K extends keyof VolunteerPayload>(key: K, value: VolunteerPayload[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    clear(key);
  };

  function toggleSubject(s: string) {
    set(
      "subjects",
      form.subjects.includes(s)
        ? form.subjects.filter((x) => x !== s)
        : [...form.subjects, s]
    );
  }

  function validate() {
    const e: Record<string, string> = {};
    if (!form.fullName.trim()) e.fullName = "Enter your full name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      e.email = "Enter your email, like name@example.com";
    if (!form.age.trim()) e.age = "Enter your age";
    if (!form.university.trim() && !form.school.trim())
      e.school = "Enter your high school or your university";
    if (form.subjects.length === 0) e.subjects = "Choose at least one subject";
    if (!form.motivation.trim()) e.motivation = "Tell us why you'd like to volunteer";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(evt: React.FormEvent<HTMLFormElement>) {
    evt.preventDefault();
    const el = evt.currentTarget;
    setServerError("");
    if (!validate()) return focusFirstError(el);
    setStatus("submitting");
    const res = await submitVolunteer({ ...form, email: email.trim() });
    if (res.ok) {
      setStatus("success");
      requestAnimationFrame(() => top.current?.scrollIntoView({ block: "center" }));
    } else {
      setServerError(res.error);
      setStatus("idle");
    }
  }

  if (status === "success") {
    return (
      <div ref={top} role="status" className="self-start border-t-4 border-secondary bg-card p-6 sm:p-8">
        <h3 className="font-display text-3xl font-bold">Application received</h3>
        <p className="mt-2 max-w-[52ch] text-lg text-muted-foreground">
          Thank you, {form.fullName.trim()}. We&apos;ll read it and email{" "}
          <span className="font-semibold text-foreground">{email.trim()}</span> with
          next steps, including a short onboarding call. If you have a resume,
          just attach it to your reply.
        </p>
        <Button asChild variant="outline" className="mt-6">
          <Link href="/">Back to the homepage</Link>
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
      <Field
        className="sm:col-span-2"
        label="Full name"
        id="fullName"
        value={form.fullName}
        onChange={(v) => set("fullName", v)}
        error={errors.fullName}
        autoComplete="name"
      />
      <Field
        label="Email"
        id="v-email"
        type="email"
        inputMode="email"
        value={email}
        onChange={(v) => {
          setEmail(v);
          clear("email");
        }}
        error={errors.email}
        autoComplete="email"
      />
      <Field
        label="Age"
        id="v-age"
        inputMode="numeric"
        maxLength={3}
        value={form.age}
        onChange={(v) => set("age", v.replace(/\D/g, ""))}
        error={errors.age}
      />
      <Field
        label="High school"
        id="v-school"
        value={form.school}
        onChange={(v) => set("school", v)}
        error={errors.school}
      />
      <Field
        label="University (if you're there now)"
        id="v-university"
        value={form.university}
        onChange={(v) => {
          set("university", v);
          clear("school");
        }}
      />
      <Field
        label="Current grade or year"
        id="v-grade"
        value={form.grade}
        onChange={(v) => set("grade", v)}
        placeholder="Grade 12, or 1st year"
      />
      <Field
        label="When you're free (optional)"
        id="v-availability"
        value={form.availability}
        onChange={(v) => set("availability", v)}
        placeholder="Weekday evenings"
      />

      <fieldset className="sm:col-span-2" aria-describedby={errors.subjects ? "subjects-error" : undefined}>
        <legend className="mb-1.5 font-semibold leading-snug">What can you tutor?</legend>
        <div className="flex flex-wrap gap-3">
          {SUBJECTS.map((s) => {
            const on = form.subjects.includes(s);
            return (
              <label
                key={s}
                className={cn(
                  "flex h-12 cursor-pointer items-center gap-3 rounded-md border bg-card px-4 font-semibold transition-colors",
                  on ? "border-primary bg-accent" : "border-input hover:border-foreground/60",
                  errors.subjects && "border-destructive"
                )}
              >
                <Checkbox
                  checked={on}
                  onCheckedChange={() => toggleSubject(s)}
                  aria-invalid={Boolean(errors.subjects)}
                />
                {s}
              </label>
            );
          })}
        </div>
        {errors.subjects ? (
          <div className="mt-1.5">
            <FieldError id="subjects-error">{errors.subjects}</FieldError>
          </div>
        ) : null}
      </fieldset>

      <div className="space-y-1.5 sm:col-span-2">
        <Label htmlFor="v-motivation">Why do you want to volunteer?</Label>
        <Textarea
          id="v-motivation"
          value={form.motivation}
          onChange={(e) => set("motivation", e.target.value)}
          rows={4}
          aria-invalid={Boolean(errors.motivation)}
          aria-describedby={errors.motivation ? "motivation-error" : undefined}
        />
        {errors.motivation ? (
          <FieldError id="motivation-error">{errors.motivation}</FieldError>
        ) : null}
      </div>

      <div className="space-y-1.5 sm:col-span-2">
        <Label htmlFor="v-experience">Anything you&apos;ve done like this before? (optional)</Label>
        <Textarea
          id="v-experience"
          value={form.experience}
          onChange={(e) => set("experience", e.target.value)}
          placeholder="Tutoring, mentoring, clubs, helping younger students"
          rows={3}
        />
      </div>

      <div className="space-y-5 sm:col-span-2">
        <p className="text-muted-foreground">
          If you&apos;re under 18, make sure a parent or guardian knows
          you&apos;re applying. We use this information to review your
          application and, if you&apos;re accepted, to coordinate sessions. See
          our{" "}
          <Link href="/privacy" className="underline underline-offset-4 hover:text-foreground">
            privacy policy
          </Link>
          .
        </p>
        {serverError ? <SubmitError message={serverError} email={siteConfig.email} /> : null}
        <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={status === "submitting"}>
          {status === "submitting" ? (
            <>
              <Loader2 className="animate-spin" />
              Sending
            </>
          ) : (
            "Send application"
          )}
        </Button>
      </div>
    </form>
  );
}
