import { Hero } from "@/components/home/hero";
import { Features } from "@/components/home/features";
import { LevelsSection } from "@/components/home/levels-section";
import { HowItWorks } from "@/components/home/how-it-works";
import { Testimonials } from "@/components/home/testimonials";
import { VolunteerBand } from "@/components/home/volunteer-band";
import { CtaBand } from "@/components/shared/cta-band";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <LevelsSection />
      <HowItWorks />
      <Testimonials />
      <VolunteerBand />
      <CtaBand />
    </>
  );
}
