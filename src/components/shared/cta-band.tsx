import Link from "next/link";
import { Button } from "@/components/ui/button";

export function CtaBand({
  title = "Ready when you are",
  description = "Signing up takes about a minute and costs nothing. We'll write back to set up the first lesson.",
  primaryLabel = "Sign up free",
  primaryHref = "/register",
  secondaryLabel,
  secondaryHref,
}: {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="on-field bg-field text-white">
      <div className="container flex flex-col items-start gap-8 py-16 sm:py-24 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="max-w-[16ch] font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.015em] sm:text-5xl lg:text-6xl">
            {title}
          </h2>
          <p className="mt-5 max-w-[48ch] text-lg text-white/85">{description}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="sun" size="lg">
            <Link href={primaryHref}>{primaryLabel}</Link>
          </Button>
          {secondaryLabel && secondaryHref ? (
            <Button asChild variant="field" size="lg">
              <Link href={secondaryHref}>{secondaryLabel}</Link>
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
