import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { AssessmentRunner } from "@/components/assessment/assessment-runner";
import { mathQuestions } from "@/lib/data/math-questions";
import { englishQuestions } from "@/lib/data/english-questions";
import type { Subject } from "@/types";

const VALID: Subject[] = ["math", "english"];

export function generateStaticParams() {
  return VALID.map((subject) => ({ subject }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ subject: string }>;
}): Promise<Metadata> {
  const { subject } = await params;
  const label = subject === "math" ? "Math" : "English";
  return {
    title: `${label} Practice Check`,
    description: `A free, optional 15-question ${label} practice check that shows which level fits.`,
  };
}

export default async function AssessmentSubjectPage({
  params,
}: {
  params: Promise<{ subject: string }>;
}) {
  const { subject: raw } = await params;
  const subject = raw as Subject;
  if (!VALID.includes(subject)) notFound();

  const questions = subject === "math" ? mathQuestions : englishQuestions;

  return (
    <section className="py-10 sm:py-16">
      <div className="container">
        <AssessmentRunner subject={subject} questions={questions} />
      </div>
    </section>
  );
}
