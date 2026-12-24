import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader } from "@/components/shared/page-header";
import { Section, SectionHeading } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { VolunteerForm } from "@/components/forms/volunteer-form";

export const metadata: Metadata = {
  title: "Become a Volunteer Tutor",
  description:
    "Tutor Math or English online with NextGen Learning. For high school and university students, no teaching experience needed.",
};

const benefits = [
  {
    title: "Real responsibility",
    description:
      "You plan lessons and lead a small group. That's leadership you can point to on an application.",
  },
  {
    title: "Practice explaining things",
    description:
      "Coaching someone at their own pace is a skill you'll use in any classroom or job.",
  },
  {
    title: "A student who gets it",
    description: "Your hour a week can change how a kid feels about school.",
  },
];

const perks = [
  "A weekly schedule that fits around your own classes",
  "Training and lesson resources",
  "A coordinator and other tutors to ask for help",
  "A reference letter after consistent service",
];

export default function VolunteerPage() {
  return (
    <>
      <PageHeader
        tone="yellow"
        title="Teach what you're good at"
        description="Tutor math or English online to kids from kindergarten to Grade 8. It's open to high school and university students, and you don't need teaching experience."
      >
        <Button asChild variant="ink" size="lg" className="mt-8">
          <Link href="#apply">Apply to volunteer</Link>
        </Button>
      </PageHeader>

      <Section>
        <div className="container grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div>
            <SectionHeading title="Why people do it" />
            <dl className="mt-8">
              {benefits.map((b) => (
                <div
                  key={b.title}
                  className="border-t border-border py-5 first:border-t-2 first:border-foreground"
                >
                  <dt className="font-display text-2xl font-bold">{b.title}</dt>
                  <dd className="mt-1 max-w-[54ch] text-lg text-muted-foreground">
                    {b.description}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="paper-ruled relative self-start border border-border px-6 pb-8 pl-14 pt-8 before:absolute before:inset-y-0 before:left-10 before:w-0.5 before:bg-pen/50">
            <h2 className="font-display text-2xl font-bold leading-8">What you get</h2>
            <ul className="mt-0 font-hand text-xl leading-8">
              {perks.map((perk) => (
                <li key={perk} className="pt-8">
                  {perk}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="apply" className="scroll-mt-16 bg-muted">
        <div className="container grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <SectionHeading
            title="Apply"
            description="It takes about five minutes. We'll email you with next steps, including a short onboarding call."
          />
          <VolunteerForm />
        </div>
      </Section>
    </>
  );
}
