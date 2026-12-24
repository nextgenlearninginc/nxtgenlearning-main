"use client";

import * as React from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { LevelLadder } from "@/components/shared/level-ladder";
import { useAssessmentLevel } from "@/hooks/use-assessment-level";
import { getLevelsForSubject, scoreToLevel } from "@/lib/data/levels";
import { cn } from "@/lib/utils";
import type { AssessmentQuestion, Subject } from "@/types";

type Phase = "intro" | "quiz" | "results";

const subjectMeta: Record<Subject, { label: string; blurb: string; paper: string }> = {
  math: {
    label: "Math",
    blurb: "The questions start with arithmetic and get harder, up to algebra.",
    paper: "paper-grid",
  },
  english: {
    label: "English",
    blurb: "The questions start with reading basics and get harder, up to essay writing.",
    paper: "paper-ruled",
  },
};

export function AssessmentRunner({
  subject,
  questions,
}: {
  subject: Subject;
  questions: AssessmentQuestion[];
}) {
  const { setLevel } = useAssessmentLevel();

  const [phase, setPhase] = React.useState<Phase>("intro");
  const [index, setIndex] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<number, string>>({});
  const heading = React.useRef<HTMLHeadingElement>(null);

  const meta = subjectMeta[subject];
  const total = questions.length;
  const current = questions[index];

  const score = React.useMemo(
    () => questions.reduce((acc, q) => acc + (answers[q.id] === q.correct ? 1 : 0), 0),
    [answers, questions]
  );
  const result = React.useMemo(() => scoreToLevel(subject, score), [subject, score]);
  const levels = getLevelsForSubject(subject);
  const activeStep = levels.findIndex((l) => l.code === result.code) + 1;

  // Take keyboard and screen-reader users to each new question or result.
  const first = React.useRef(true);
  React.useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    heading.current?.focus({ preventScroll: true });
  }, [index, phase]);

  function next() {
    if (index < total - 1) {
      setIndex((i) => i + 1);
      return;
    }
    setLevel(result.code);
    setPhase("results");
    window.scrollTo({ top: 0 });
  }

  function restart() {
    setAnswers({});
    setIndex(0);
    setPhase("intro");
  }

  if (phase === "intro") {
    return (
      <div className="max-w-3xl">
        <h1
          ref={heading}
          tabIndex={-1}
          className="font-display text-[2.75rem] font-extrabold leading-none tracking-[-0.02em] outline-none focus-visible:ring-0 sm:text-6xl"
        >
          {meta.label} practice check
        </h1>
        <p className="mt-6 max-w-[54ch] text-lg text-muted-foreground sm:text-xl">
          {total} multiple-choice questions, about 10 minutes, no timer.{" "}
          {meta.blurb} If one is too hard, take your best guess and keep going.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button size="lg" onClick={() => setPhase("quiz")}>
            Start
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/assessment">Choose another subject</Link>
          </Button>
        </div>
      </div>
    );
  }

  if (phase === "results") {
    return (
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <h1
            ref={heading}
            tabIndex={-1}
            className="font-display text-[2.75rem] font-extrabold leading-none tracking-[-0.02em] outline-none focus-visible:ring-0 sm:text-6xl"
          >
            {result.code} looks like a good place to start
          </h1>
          <p className="mt-6 text-xl">
            {score} out of {total} right.{" "}
            <strong className="font-semibold">{result.title}:</strong>{" "}
            {result.summary}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/register">Sign up free</Link>
            </Button>
            <Button variant="outline" size="lg" onClick={restart}>
              Start over
            </Button>
          </div>
          <p className="mt-6 max-w-[54ch] text-muted-foreground">
            Only you can see this result, and the sign-up form doesn&apos;t ask
            for it. Mention it when we email you if you think it helps.
          </p>
        </div>
        <div className="self-end">
          <LevelLadder levels={levels} active={activeStep} />
          <div className="border-t-[6px] border-sun bg-muted p-6">
            <h2 className="font-display text-xl font-bold">What {result.code} covers</h2>
            <ul className="mt-2">
              {result.focus.map((f) => (
                <li key={f} className="border-b border-border py-2 last:border-b-0">
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  }

  const selected = answers[current.id];

  return (
    <div className="mx-auto max-w-2xl">
      <p className="mb-2 font-semibold">
        Question {index + 1} of {total}
      </p>
      <Progress value={(index / total) * 100} aria-label="Progress" />

      <div className={cn("mt-6 border border-border p-5 sm:p-8", meta.paper)}>
        <h1
          ref={heading}
          tabIndex={-1}
          id="question"
          className="font-display text-2xl font-bold leading-8 outline-none focus-visible:ring-0 sm:text-3xl sm:leading-[2.5rem]"
        >
          {current.prompt}
        </h1>

        <div role="group" aria-labelledby="question" className="mt-6 grid gap-3">
          {current.options.map((opt) => {
            const on = selected === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={on}
                onClick={() => setAnswers((a) => ({ ...a, [current.id]: opt.id }))}
                className={cn(
                  "flex min-h-14 items-center gap-4 rounded-md border-2 px-4 py-3 text-left text-lg transition-colors",
                  on
                    ? "border-sun bg-sun text-sun-foreground"
                    : "border-foreground/20 bg-card hover:border-foreground/60"
                )}
              >
                <span className="w-5 shrink-0 font-display font-bold">{opt.id.toUpperCase()}</span>
                {opt.text}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <Button
          variant="ghost"
          size="lg"
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          disabled={index === 0}
        >
          Back
        </Button>
        <Button size="lg" onClick={next} disabled={!selected}>
          {index === total - 1 ? "See the level" : "Next"}
        </Button>
      </div>
    </div>
  );
}
