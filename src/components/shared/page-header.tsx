import * as React from "react";
import { cn } from "@/lib/utils";

const tones = {
  plain: "",
  blue: "on-field bg-field text-white",
  yellow: "bg-sun text-sun-foreground",
};

export function PageHeader({
  title,
  description,
  tone = "plain",
  children,
  className,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  tone?: keyof typeof tones;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn(tones[tone], className)}>
      <div className="container py-14 sm:py-20">
        <h1 className="max-w-[17ch] font-display text-[2.75rem] font-extrabold leading-[1] tracking-[-0.02em] sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        {description ? (
          <p
            className={cn(
              "mt-6 max-w-[56ch] text-lg sm:text-xl sm:leading-relaxed",
              tone === "plain" && "text-muted-foreground",
              tone === "blue" && "text-white/85"
            )}
          >
            {description}
          </p>
        ) : null}
        {children}
      </div>
    </section>
  );
}
