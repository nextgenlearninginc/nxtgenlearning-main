import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Worksheet } from "@/components/home/worksheet";

export function Hero() {
  return (
    <section className="on-field bg-field text-white">
      <div className="container grid gap-12 pt-12 sm:pt-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:pt-14">
        <div className="lg:pb-10">
          <h1 className="font-display text-[2.9rem] font-extrabold leading-[0.98] tracking-[-0.02em] sm:text-6xl xl:text-[4.6rem]">
            Free online math and English tutoring for every student.
          </h1>
          <p className="mt-6 max-w-[46ch] text-lg text-white/85 sm:text-xl sm:leading-relaxed">
            Your child meets a volunteer tutor online every week, in a small
            group working at the same level. It never costs anything.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="sun" size="lg">
              <Link href="/register">Sign up free</Link>
            </Button>
            <Button asChild variant="field" size="lg">
              <Link href="/volunteer">Become a volunteer</Link>
            </Button>
          </div>
          <p className="mt-5 text-white/75">
            Kindergarten to Grade 8. Signing up takes about a minute.
          </p>
        </div>

        {/* Hangs over the edge of the blue, like a sheet left on a desk. */}
        <div className="relative z-10 -mb-14 lg:-mb-12 lg:self-end">
          <Worksheet />
        </div>
      </div>
    </section>
  );
}
