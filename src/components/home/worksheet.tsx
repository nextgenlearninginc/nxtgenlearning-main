"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { Subject } from "@/types";

type Choice = { text: string; note: string };

type Problem = {
  id: string;
  prompt: string;
  question: React.ReactNode;
  choices: Choice[];
  correct: number;
  /** Extra working shown once the right answer is picked. */
  working?: React.ReactNode;
};

function Fraction({ top, bottom }: { top: string; bottom: string }) {
  return (
    <span className="inline-flex flex-col items-center align-middle leading-none">
      <span className="px-1.5 pb-1">{top}</span>
      <span className="border-t-[3px] border-current px-1.5 pt-1.5">{bottom}</span>
      <span className="sr-only"> (that is {top} over {bottom})</span>
    </span>
  );
}

/** Eight equal pieces: two shaded, then three more. */
function EighthsBar() {
  return (
    <span className="flex w-full max-w-[15rem]" role="img" aria-label="A bar cut into 8 pieces with 2 and then 3 more shaded">
      {Array.from({ length: 8 }).map((_, i) => (
        <span
          key={i}
          className={cn(
            "h-6 flex-1 border-2 border-l-0 border-foreground first:border-l-2",
            i < 2 ? "bg-primary" : i < 5 ? "bg-sun" : "bg-card"
          )}
        />
      ))}
    </span>
  );
}

const problems: Record<Subject, Problem[]> = {
  math: [
    {
      id: "fractions",
      prompt: "Add the fractions.",
      question: (
        <span className="flex items-center gap-3">
          <Fraction top="2" bottom="8" />
          <span>+</span>
          <Fraction top="3" bottom="8" />
          <span>=</span>
          <span>?</span>
        </span>
      ),
      choices: [
        {
          text: "5/16",
          note: "So close, lots of people do this! The 8 is only the size of each piece. Adding pieces doesn't change their size, so leave it alone.",
        },
        { text: "5/8", note: "Yes! The pieces are the same size, so just count them. 2 and 3 more is 5." },
        {
          text: "6/8",
          note: "That's 2 × 3. Look at the sign again: how many pieces do you have if you start with 2 and get 3 more?",
        },
      ],
      correct: 1,
      working: <EighthsBar />,
    },
    {
      id: "equation",
      prompt: "Solve for x.",
      question: <span>5x + 3 = 23</span>,
      choices: [
        {
          text: "x = 20",
          note: "Great first step! Taking away the 3 gives 5x = 20. That's five x's though. What is just one?",
        },
        { text: "x = 4", note: "Yes! Take away the 3, then split 20 into 5 equal parts." },
        {
          text: "x = 15",
          note: "You took the 5 away from 20. But 5x means 5 times x, so what undoes multiplying?",
        },
      ],
      correct: 1,
      working: (
        <span className="font-hand text-xl leading-snug text-pen">
          5x = 20, so x = 20 ÷ 5
        </span>
      ),
    },
  ],
  english: [
    {
      id: "verbs",
      prompt: "Pick the word that fits.",
      question: (
        <span>
          My brother and I <Blank /> home together.
        </span>
      ),
      choices: [
        {
          text: "walks",
          note: "It sounds fine after \"I\", right? Try swapping \"my brother and I\" for \"we\" and read it out loud.",
        },
        { text: "walk", note: "Yes! \"My brother and I\" is the same as \"we\", and we walk." },
        {
          text: "walking",
          note: "Almost. \"Walking\" needs a helper, like \"are walking\". Which one can stand on its own?",
        },
      ],
      correct: 1,
    },
    {
      id: "its",
      prompt: "Pick the word that fits.",
      question: (
        <span>
          The cat licked <Blank /> paw.
        </span>
      ),
      choices: [
        { text: "its", note: "Yes! \"Its\" shows belonging, just like \"his\" and \"her\". No apostrophe there either." },
        {
          text: "it's",
          note: "Everyone trips on this one. \"It's\" is short for \"it is\". Does \"the cat licked it is paw\" work?",
        },
        {
          text: "its'",
          note: "This one isn't a real word, so you can always cross it out. Two left!",
        },
      ],
      correct: 0,
    },
  ],
};

function Blank() {
  return (
    <span className="mx-1 inline-block w-20 border-b-[3px] border-current align-baseline">
      <span className="sr-only">blank</span>
    </span>
  );
}

/**
 * The first thing on the site: a real problem you can answer, with the kind of
 * reply a tutor would give. Wrong answers get a hint instead of a red cross.
 */
export function Worksheet() {
  const [subject, setSubject] = React.useState<Subject>("math");
  const [index, setIndex] = React.useState(0);
  const [picked, setPicked] = React.useState<number | null>(null);

  const problem = problems[subject][index];
  const solved = picked === problem.correct;

  function changeSubject(next: Subject) {
    setSubject(next);
    setIndex(0);
    setPicked(null);
  }

  return (
    <div className="relative text-foreground">
      {/* The sheet underneath */}
      <div
        aria-hidden
        className="absolute inset-0 origin-bottom-left rotate-[2.2deg] rounded-sm bg-[hsl(225_70%_88%)] dark:bg-[hsl(229_40%_22%)]"
      />
      <div
        className={cn(
          "relative rounded-sm px-5 pb-6 pt-5 sm:px-8 sm:pb-8 sm:pt-6",
          subject === "math" ? "paper-grid" : "paper-ruled"
        )}
      >
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-xl font-bold">Try one</h2>
          <div className="flex rounded-md bg-accent p-1" role="group" aria-label="Subject">
            {(["math", "english"] as const).map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={subject === s}
                onClick={() => changeSubject(s)}
                className={cn(
                  "h-10 rounded-[5px] px-4 font-display font-semibold transition-colors",
                  subject === s
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {s === "math" ? "Math" : "English"}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-6 text-muted-foreground">{problem.prompt}</p>
        <div
          className={cn(
            "mt-2 flex min-h-[5.5rem] items-center font-display font-bold",
            subject === "math"
              ? "text-[2.6rem] sm:text-5xl"
              : "text-[1.75rem] leading-snug sm:text-[2.1rem]"
          )}
        >
          {problem.question}
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-4">
          {problem.choices.map((choice, i) => {
            const isPicked = picked === i;
            return (
              <button
                key={choice.text}
                type="button"
                aria-pressed={isPicked}
                onClick={() => setPicked(i)}
                className={cn(
                  "relative h-14 rounded-md border-2 bg-card font-display text-lg font-semibold transition-colors sm:text-xl",
                  isPicked
                    ? "border-transparent"
                    : "border-foreground/25 hover:border-foreground/70"
                )}
              >
                {choice.text}
                {isPicked ? <PenCircle key={`${problem.id}-${i}`} /> : null}
              </button>
            );
          })}
        </div>

        <div aria-live="polite" className="mt-6 min-h-[11.5rem] sm:min-h-[10rem]">
          {picked === null ? (
            <p className="max-w-[38ch] text-muted-foreground">
              Pick an answer to see how a tutor would talk you through it. Wrong
              ones are fine.
            </p>
          ) : (
            <>
              <p className="font-hand text-[1.3rem] leading-[1.4] text-pen sm:text-[1.4rem]">
                {problem.choices[picked].note}
              </p>
              {solved ? (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex-1">{problem.working}</div>
                  <Button
                    size="sm"
                    onClick={() => {
                      setIndex((index + 1) % problems[subject].length);
                      setPicked(null);
                    }}
                  >
                    Try another
                  </Button>
                </div>
              ) : null}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function PenCircle() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 130 64"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -inset-x-1.5 -inset-y-1.5 h-[calc(100%+0.75rem)] w-[calc(100%+0.75rem)] overflow-visible text-pen"
      fill="none"
    >
      <path
        className="pen-stroke"
        pathLength={1}
        d="M84 6C52 1 12 8 6 30c-6 24 36 31 66 29 32-2 56-14 53-32C122 9 78 3 44 10"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
