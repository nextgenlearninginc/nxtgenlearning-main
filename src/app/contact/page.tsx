import type { Metadata } from "next";

import { ContactForm } from "@/components/forms/contact-form";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with NextGen Learning about signing up, volunteering, partnering, or a safety concern.",
};

export default function ContactPage() {
  return (
    <section className="py-14 sm:py-20">
      <div className="container grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <h1 className="font-display text-[2.75rem] font-extrabold leading-none tracking-[-0.02em] sm:text-6xl">
            Talk to us
          </h1>
          <p className="mt-6 max-w-[44ch] text-lg text-muted-foreground">
            Ask about signing up, volunteering, or bringing NextGen to your
            school, library or community group. We reply within one business day.
          </p>
          <p className="mt-6 text-lg">
            Prefer email? Write to{" "}
            <a href={`mailto:${siteConfig.email}`} className="link break-words">
              {siteConfig.email}
            </a>
          </p>
          <div className="mt-10 max-w-[30rem] border-l-4 border-pen py-1 pl-5">
            <h2 className="font-display text-xl font-bold">Report a safety concern</h2>
            <p className="mt-1 text-muted-foreground">
              Something about a session or a volunteer didn&apos;t feel right?
              Email{" "}
              <a href={`mailto:${siteConfig.safetyEmail}?subject=Safety%20concern`} className="link break-words">
                {siteConfig.safetyEmail}
              </a>
              . We treat these as a priority.
            </p>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
