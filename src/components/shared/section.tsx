import * as React from "react";
import { cn } from "@/lib/utils";

export function Section({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <section className={cn("py-16 sm:py-24", className)} {...props}>
      {children}
    </section>
  );
}

export function SectionHeading({
  title,
  description,
  className,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <h2 className="max-w-[20ch] font-display text-4xl font-bold leading-[1.05] tracking-[-0.015em] sm:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 max-w-[56ch] text-lg text-muted-foreground">
          {description}
        </p>
      ) : null}
    </div>
  );
}
