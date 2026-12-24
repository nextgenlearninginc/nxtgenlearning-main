import { siteConfig } from "@/lib/site";

export type LegalSection = { heading: string; body: string[] };

export function LegalPage({
  title,
  description,
  updated,
  sections,
}: {
  title: string;
  description: string;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <article className="py-14 sm:py-20">
      <div className="container grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <div>
          <h1 className="font-display text-[2.75rem] font-extrabold leading-none tracking-[-0.02em] sm:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-[40ch] text-lg text-muted-foreground">{description}</p>
          <p className="mt-4 text-muted-foreground">Last updated {updated}</p>
        </div>
        <div className="max-w-[68ch] space-y-10">
          {sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-2xl font-bold">{section.heading}</h2>
              <div className="mt-2 space-y-3">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
          <section className="border-t-2 border-foreground pt-6">
            <h2 className="font-display text-2xl font-bold">Questions?</h2>
            <p className="mt-2">
              Email{" "}
              <a href={`mailto:${siteConfig.email}`} className="link">
                {siteConfig.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
