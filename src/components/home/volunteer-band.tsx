import Link from "next/link";
import { Button } from "@/components/ui/button";

export function VolunteerBand() {
  return (
    <section className="bg-sun text-sun-foreground">
      <div className="container flex flex-col items-start gap-8 py-14 sm:py-20 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="max-w-[18ch] font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.015em] sm:text-5xl lg:text-6xl">
            Good at math or English? Teach it.
          </h2>
          <p className="mt-5 max-w-[50ch] text-lg">
            Our tutors are high school and university students. You don&apos;t
            need teaching experience, and we give you the lesson resources.
          </p>
        </div>
        <Button asChild variant="ink" size="lg">
          <Link href="/volunteer">Become a volunteer</Link>
        </Button>
      </div>
    </section>
  );
}
