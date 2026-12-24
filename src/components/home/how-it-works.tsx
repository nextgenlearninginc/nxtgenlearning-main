import { howItWorks } from "@/lib/data/content";

/** Four real steps in order, laid out like a page of loose-leaf. */
export function HowItWorks() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.015em] sm:text-5xl">
            Four steps to the first session
          </h2>
          <p className="mt-5 max-w-[40ch] text-lg text-muted-foreground">
            Most families go from signing up to their first session in about a
            week.
          </p>
        </div>
        <ol className="relative border-t border-rule before:absolute before:inset-y-0 before:left-14 before:w-0.5 before:bg-pen/50 sm:before:left-20">
          {howItWorks.map((step, i) => (
            <li
              key={step.title}
              className="grid grid-cols-[3.5rem_1fr] border-b border-rule sm:grid-cols-[5rem_1fr]"
            >
              <span
                aria-hidden
                className="pt-5 font-display text-4xl font-extrabold leading-none text-primary sm:text-5xl"
              >
                {i + 1}
              </span>
              <div className="py-5 pl-5 sm:pl-8">
                <h3 className="font-display text-2xl font-bold">{step.title}</h3>
                <p className="mt-1 max-w-[52ch] text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
