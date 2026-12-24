import Link from "next/link";
import { LevelExplorer } from "@/components/shared/level-ladder";

export function LevelsSection() {
  return (
    <section className="bg-muted py-20 sm:py-28">
      <div className="container">
        <div className="grid gap-5 lg:grid-cols-2 lg:gap-16">
          <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.015em] sm:text-5xl">
            Grouped by level, not by grade
          </h2>
          <p className="max-w-[56ch] text-lg text-muted-foreground">
            A strong Grade 4 reader and a Grade 6 student who needs a refresher
            can be in the same group, because they&apos;re ready for the same
            next step. Tap a step to see what the work looks like, or{" "}
            <Link href="/programs" className="link">
              read about both programs
            </Link>
            .
          </p>
        </div>
        <LevelExplorer className="mt-12" />
      </div>
    </section>
  );
}
