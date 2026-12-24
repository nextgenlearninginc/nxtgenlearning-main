"use client";

import * as React from "react";

import { englishLevels, mathLevels } from "@/lib/data/levels";
import { cn } from "@/lib/utils";
import type { LevelInfo, Subject } from "@/types";

const tints = [
  "bg-primary/[0.09]",
  "bg-primary/[0.14]",
  "bg-primary/[0.19]",
  "bg-primary/[0.24]",
  "bg-primary/[0.3]",
];

/** Static staircase, used where a level is being shown rather than chosen. */
export function LevelLadder({
  levels = mathLevels,
  active,
  className,
}: {
  levels?: LevelInfo[];
  /** 1-based step to highlight */
  active: number;
  className?: string;
}) {
  return (
    <ol className={cn("flex items-end", className)}>
      {levels.map((level, i) => {
        const on = i + 1 === active;
        return (
          <li
            key={level.code}
            aria-current={on ? "step" : undefined}
            style={{ height: 48 + i * 24 }}
            className={cn(
              "flex flex-1 items-start justify-center pt-2.5 font-display text-lg font-bold",
              on ? "bg-sun text-sun-foreground" : tints[i]
            )}
          >
            {level.code}
          </li>
        );
      })}
    </ol>
  );
}

/** The five levels as stairs. Picking a step opens what is taught there. */
export function LevelExplorer({ className }: { className?: string }) {
  const [subject, setSubject] = React.useState<Subject>("math");
  const [active, setActive] = React.useState(1);
  const levels = subject === "math" ? mathLevels : englishLevels;
  const level = levels[active];
  const tabs = React.useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: React.KeyboardEvent) {
    const move = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!move) return;
    e.preventDefault();
    const next = (active + move + levels.length) % levels.length;
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className={className}>
      <div className="relative z-10 flex w-fit gap-6" role="group" aria-label="Subject">
        {(["math", "english"] as const).map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={subject === s}
            onClick={() => setSubject(s)}
            className={cn(
              "h-11 border-b-4 font-display text-xl font-bold transition-colors",
              subject === s
                ? "border-sun text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground"
            )}
          >
            {s === "math" ? "Math" : "English"}
          </button>
        ))}
      </div>

      <div
        role="tablist"
        aria-label={`${subject === "math" ? "Math" : "English"} levels`}
        onKeyDown={onKeyDown}
        className="mt-6 flex items-end sm:mt-0"
      >
        {levels.map((l, i) => {
          const on = i === active;
          return (
            <button
              key={l.code}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`level-tab-${i}`}
              aria-selected={on}
              aria-controls="level-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              style={{ "--step": i } as React.CSSProperties}
              className={cn(
                "flex h-[calc(4.5rem+var(--step)*1.75rem)] min-w-0 flex-1 flex-col items-start px-2.5 pt-3 text-left transition-colors focus-visible:z-10 sm:h-[calc(6rem+var(--step)*3rem)] sm:px-5 sm:pt-4",
                on
                  ? "bg-sun text-sun-foreground"
                  : cn(tints[i], "hover:bg-primary/40")
              )}
            >
              <span className="font-display text-xl font-extrabold sm:text-3xl">
                {l.code}
              </span>
              <span className="hidden font-semibold leading-tight sm:block">{l.short}</span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id="level-panel"
        aria-labelledby={`level-tab-${active}`}
        className="grid border-t-[6px] border-sun bg-card lg:grid-cols-[1.1fr_1fr]"
      >
        <div className="p-6 sm:p-8">
          <h3 className="font-display text-2xl font-bold sm:text-3xl">
            {level.title}
          </h3>
          <p className="mt-2 max-w-[52ch] text-lg text-muted-foreground">
            {level.summary}
          </p>
          <ul className="mt-5 grid gap-x-8 gap-y-1.5 sm:grid-cols-2">
            {level.focus.map((f) => (
              <li key={f} className="border-b border-rule py-1.5 font-semibold">
                {f}
              </li>
            ))}
          </ul>
        </div>
        <div
          className={cn(
            "flex min-h-[9rem] items-center justify-center px-6 py-8 text-center font-hand text-3xl leading-snug sm:text-4xl",
            subject === "math" ? "paper-grid" : "paper-ruled"
          )}
        >
          <span className="max-w-[16ch]">{level.sample}</span>
        </div>
      </div>
    </div>
  );
}
