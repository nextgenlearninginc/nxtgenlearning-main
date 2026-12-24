import { testimonials } from "@/lib/data/content";

/**
 * Shows nothing until there are real, consented quotes in
 * src/lib/data/content.ts. See the note there before adding any.
 */
export function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section className="py-20 sm:py-28">
      <div className="container">
        <h2 className="font-display text-4xl font-bold tracking-[-0.015em] sm:text-5xl">
          What families say
        </h2>
        <div className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {testimonials.map((t) => (
            <figure key={t.name} className="border-t-2 border-foreground pt-6">
              <blockquote className="text-xl">{t.quote}</blockquote>
              <figcaption className="mt-4 text-muted-foreground">
                <span className="font-semibold text-foreground">{t.name}</span>, {t.role}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
