import type { Metadata } from "next";
import Link from "next/link";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/lib/data/content";
import { CtaBand } from "@/components/shared/cta-band";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about NextGen Learning's free online tutoring: who can join, how sessions work, how students are grouped, and volunteering.",
};

export default function FaqPage() {
  return (
    <>
      <section className="py-14 sm:py-20">
        <div className="container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h1 className="font-display text-[2.75rem] font-extrabold leading-none tracking-[-0.02em] sm:text-6xl">
              Common questions
            </h1>
            <p className="mt-6 max-w-[38ch] text-lg text-muted-foreground">
              Not here?{" "}
              <Link href="/contact" className="link">
                Send us a message
              </Link>
              . We usually reply within one business day.
            </p>
          </div>
          <Accordion
            type="single"
            collapsible
            defaultValue="item-0"
            className="border-t-2 border-foreground"
          >
            {faqs.map((faq, i) => (
              <AccordionItem key={faq.question} value={`item-${i}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
