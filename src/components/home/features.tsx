import { facts } from "@/lib/data/content";

export function Features() {
  return (
    <section className="pb-20 pt-32 sm:pb-28">
      <div className="container">
        <h2 className="max-w-[18ch] font-display text-4xl font-bold leading-[1.05] tracking-[-0.015em] sm:text-5xl">
          What your child gets
        </h2>
        <dl className="mt-10 grid gap-x-12 md:grid-cols-2 lg:grid-cols-3">
          {facts.map((fact) => (
            <div key={fact.term} className="border-t-2 border-foreground py-6 lg:pb-10">
              <dt className="text-muted-foreground">{fact.term}</dt>
              <dd>
                <span className="mt-1 block font-display text-[1.7rem] font-bold leading-tight">
                  {fact.value}
                </span>
                <span className="mt-2 block max-w-[36ch] text-muted-foreground">
                  {fact.detail}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
