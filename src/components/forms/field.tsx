import * as React from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

/** A labelled text input with its error message wired up for screen readers. */
export function Field({
  label,
  id,
  value,
  onChange,
  error,
  hint,
  className,
  ...props
}: Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> & {
  label: string;
  id: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  hint?: string;
}) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        {...props}
      />
      {error ? (
        <FieldError id={`${id}-error`}>{error}</FieldError>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-base text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function FieldError({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <p id={id} className="text-base font-semibold text-destructive">
      {children}
    </p>
  );
}

/** Shown when the server turns a submission down, with a way to carry on. */
export function SubmitError({ message, email }: { message: string; email: string }) {
  return (
    <p role="alert" className="border-l-4 border-destructive py-1 pl-4">
      {message} Your answers are still here. You can also email us at{" "}
      <a href={`mailto:${email}`} className="link">
        {email}
      </a>
      .
    </p>
  );
}

/** Move focus to the first field with an error so it can't be missed. */
export function focusFirstError(form: HTMLFormElement) {
  requestAnimationFrame(() => {
    form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  });
}
