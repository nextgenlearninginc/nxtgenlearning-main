"use client";

import * as React from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Field,
  FieldError,
  SubmitError,
  focusFirstError,
} from "@/components/forms/field";
import { submitContactMessage } from "@/lib/services";
import { siteConfig } from "@/lib/site";

const empty = { name: "", email: "", message: "" };

export function ContactForm() {
  const [form, setForm] = React.useState(empty);
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [status, setStatus] = React.useState<"idle" | "submitting" | "success">("idle");
  const [serverError, setServerError] = React.useState("");

  const set = (key: keyof typeof form, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors(({ [key]: _cleared, ...rest }) => rest);
  };

  async function handleSubmit(evt: React.FormEvent<HTMLFormElement>) {
    evt.preventDefault();
    const el = evt.currentTarget;
    setServerError("");
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      e.email = "Enter your email, like name@example.com";
    if (!form.message.trim()) e.message = "Write a message";
    setErrors(e);
    if (Object.keys(e).length > 0) return focusFirstError(el);

    setStatus("submitting");
    const res = await submitContactMessage({ ...form, email: form.email.trim() });
    if (res.ok) {
      setStatus("success");
    } else {
      setServerError(res.error);
      setStatus("idle");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="self-start border-t-4 border-secondary bg-muted p-6 sm:p-8">
        <h2 className="font-display text-3xl font-bold">Message sent</h2>
        <p className="mt-2 text-lg text-muted-foreground">
          Thanks, {form.name.trim()}. We&apos;ll reply to {form.email.trim()} within
          one business day.
        </p>
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => {
            setForm(empty);
            setStatus("idle");
          }}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 self-start" noValidate>
      <Field
        label="Your name"
        id="name"
        value={form.name}
        onChange={(v) => set("name", v)}
        error={errors.name}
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
      <div className="space-y-1.5">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          value={form.message}
          onChange={(e) => set("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          rows={6}
        />
        {errors.message ? <FieldError id="message-error">{errors.message}</FieldError> : null}
      </div>

      {serverError ? <SubmitError message={serverError} email={siteConfig.email} /> : null}

      <Button type="submit" size="lg" className="w-full" disabled={status === "submitting"}>
        {status === "submitting" ? (
          <>
            <Loader2 className="animate-spin" />
            Sending
          </>
        ) : (
          "Send message"
        )}
      </Button>
      <p className="text-base text-muted-foreground">
        We only use your name and email to reply. See our{" "}
        <Link href="/privacy" className="underline underline-offset-4 hover:text-foreground">
          privacy policy
        </Link>
        .
      </p>
    </form>
  );
}
