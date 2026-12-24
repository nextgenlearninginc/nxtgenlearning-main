import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="paper-grid">
      <div className="container flex min-h-[68vh] flex-col items-start justify-center py-20">
        <h1 className="max-w-[14ch] font-display text-5xl font-extrabold leading-none tracking-[-0.02em] sm:text-7xl">
          This page doesn&apos;t add up
        </h1>
        <p className="mt-6 max-w-[44ch] bg-card text-lg text-muted-foreground">
          There&apos;s nothing at this address. The link may be old, or there
          may be a typo in it.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href="/">Go to the homepage</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="bg-card">
            <Link href="/contact">Tell us about it</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
