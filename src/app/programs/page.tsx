import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/shared/cta-band";
import { programs } from "@/lib/data/content";
import { mathLevels, englishLevels } from "@/lib/data/levels";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "Free Math and English programs from NextGen Learning. Students are grouped by skill level, not age, across five levels in each subject.",
};

export default function ProgramsPage() {
  return (
    <>
      <PageHeader
        tone="blue"
        title="Two subjects, five levels each"
        description="Students join the level that matches what they're ready to learn next, whatever grade they're in. We help you find the right starting point after you sign up."
      >
        <div className="mt-8 flex flex-wrap gap-3">
          {programs.map((p) => (
            <Button key={p.id} asChild variant="field" size="lg">
              <Link href={`#${p.id}`}>{p.name} levels</Link>
            </Button>
          ))}
        </div>
      </PageHeader>

      {programs.map((program) => {
        const isMath = program.id === "math";
        const levels = isMath ? mathLevels : englishLevels;
        return (
          <section
            key={program.id}
            id={program.id}
            className={cn("scroll-mt-16 py-16 sm:py-24", !isMath && "bg-muted")}
          >
            <div className="container grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <h2 className="font-display text-5xl font-extrabold tracking-[-0.02em] sm:text-6xl">
                  {program.name}
                </h2>
                <p className="mt-3 font-display text-2xl font-semibold text-primary">
                  {program.tagline}
                </p>
                <p className="mt-4 max-w-[44ch] text-lg text-muted-foreground">
                  {program.description}
                </p>
                <p className="mt-4 max-w-[44ch] text-muted-foreground">
                  Covers {program.topics.slice(0, -1).join(", ").toLowerCase()} and{" "}
                  {program.topics[program.topics.length - 1].toLowerCase()}.
                </p>
                <Button asChild size="lg" className="mt-8">
                  <Link href="/register">Sign up for {program.name}</Link>
                </Button>
              </div>

              <ol className="space-y-4">
                {levels.map((level) => (
                  <li
                    key={level.code}
                    className="grid overflow-hidden rounded-sm border border-border bg-card sm:grid-cols-[1fr_15rem]"
                  >
                    <div className="p-5 sm:p-6">
                      <h3 className="flex items-baseline gap-3 font-display text-2xl font-bold leading-tight">
                        <span className="text-primary">{level.code}</span>
                        {level.title}
                      </h3>
                      <p className="mt-2 text-muted-foreground">{level.summary}</p>
                    </div>
                    <div
                      className={cn(
                        "flex min-h-[5.5rem] items-center justify-center border-t border-border px-4 py-3 text-center font-hand text-xl leading-snug sm:border-l sm:border-t-0",
                        isMath ? "paper-grid sm:text-2xl" : "paper-ruled"
                      )}
                    >
                      {level.sample}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        );
      })}

      <CtaBand
        title="Not sure which level?"
        description="You don't have to know. Sign up and we'll work it out together. If you're curious now, there's an optional 15-question practice check."
        secondaryLabel="Try the practice check"
        secondaryHref="/assessment"
      />
    </>
  );
}
