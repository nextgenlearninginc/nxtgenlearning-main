import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { Section, SectionHeading } from "@/components/shared/section";
import { CtaBand } from "@/components/shared/cta-band";
import { coreValues } from "@/lib/data/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "NextGen Learning is a student-run initiative making Math and English tutoring free for kindergarten to Grade 8.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="Help with school shouldn't depend on money"
        description="NextGen Learning is a student-run initiative. High school and university volunteers teach math and English online, for free, to kids from kindergarten to Grade 8."
      />

      <Section className="bg-muted">
        <div className="container grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading title="Why we started" />
          <div className="max-w-[60ch] space-y-5 text-lg sm:text-xl sm:leading-relaxed">
            <p>
              Private tutoring can cost more per hour than many families can
              spend in a week. So the students who would gain the most from
              extra help are often the least likely to get it.
            </p>
            <p>
              We also knew plenty of older students who are good at this stuff
              and happy to share it. Put the two together over a video call and
              the price can be zero.
            </p>
            <p>
              Groups are small and sorted by level, so every student starts
              where they actually are and nobody gets lost in the crowd.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <div className="container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading title="What we stand for" />
          <dl>
            {coreValues.map((value) => (
              <div
                key={value.title}
                className="grid gap-1 border-t border-border py-5 first:border-t-2 first:border-foreground sm:grid-cols-[13rem_1fr] sm:gap-6"
              >
                <dt className="font-display text-2xl font-bold">{value.title}</dt>
                <dd className="text-lg text-muted-foreground">{value.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <section className="bg-sun text-sun-foreground">
        <div className="container py-16 sm:py-24">
          <h2 className="font-display text-xl font-bold">Where we want to get to</h2>
          <p className="mt-4 max-w-[26ch] text-balance font-display text-3xl font-bold leading-[1.12] tracking-[-0.01em] sm:text-5xl">
            Every child has a tutor who cares, and the confidence to enjoy
            learning.
          </p>
        </div>
      </section>

      <CtaBand
        title="Learn with us, or teach with us"
        description="There's a place for you either way."
        secondaryLabel="Become a volunteer"
        secondaryHref="/volunteer"
      />
    </>
  );
}
