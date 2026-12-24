import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { mathLevels, englishLevels } from "@/lib/data/levels";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Free Practice Check",
  description:
    "An optional 15-question practice check in Math or English that shows which NextGen Learning level fits. About 10 minutes.",
};

const choices = [
  {
    subject: "math" as const,
    title: "Math",
    description: "From times tables to quadratics.",
    paper: "paper-grid",
    levels: mathLevels,
  },
  {
    subject: "english" as const,
    title: "English",
    description: "From rhyming words to thesis statements.",
    paper: "paper-ruled",
    levels: englishLevels,
  },
];

export default function AssessmentPage() {
  return (
    <>
      <PageHeader
        title="Curious where your child stands?"
        description="This practice check is optional, and you don't need it to sign up. It's 15 questions with no timer, and you'll see a level at the end."
      />
      <section className="pb-24">
        <div className="container grid gap-6 md:grid-cols-2">
          {choices.map((choice) => (
            <div key={choice.subject} className={cn("border border-border p-6 sm:p-8", choice.paper)}>
              <h2 className="font-display text-4xl font-extrabold leading-8">{choice.title}</h2>
              <p className="mt-3 w-fit bg-card text-lg text-muted-foreground">
                {choice.description}
              </p>
              <ul className="mt-6 divide-y divide-border border border-border bg-card">
                {choice.levels.map((l) => (
                  <li key={l.code} className="flex gap-4 px-4 py-2.5">
                    <span className="w-7 font-display font-bold text-primary">{l.code}</span>
                    {l.title}
                  </li>
                ))}
              </ul>
              <Button asChild size="lg" className="mt-6 w-full">
                <Link href={`/assessment/${choice.subject}`}>Start {choice.title}</Link>
              </Button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
