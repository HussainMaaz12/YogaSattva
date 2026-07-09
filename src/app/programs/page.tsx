import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { ProgramsHero } from "@/components/programs/ProgramsHero";
import { FeaturedExperiences } from "@/components/programs/FeaturedExperiences";
import { FindYourPath } from "@/components/programs/FindYourPath";
import { FindYourTime } from "@/components/programs/FindYourTime";
import { InstructorSpotlight } from "@/components/programs/InstructorSpotlight";
import { WhatYoullLearn } from "@/components/programs/WhatYoullLearn";
import { RealJourneys } from "@/components/programs/RealJourneys";
import { ProgramFAQs } from "@/components/programs/ProgramFAQs";
import { BookingCTA } from "@/components/programs/BookingCTA";

export const metadata: Metadata = {
  title: "Programs | YogaSattva",
  description:
    "Discover curated yoga programs designed around your goals — not yoga styles. Find the practice that finds you.",
};

export default function ProgramsPage() {
  return (
    <main className="min-h-screen bg-bg-primary text-text-primary">
      <Header />
      <ProgramsHero />
      <FeaturedExperiences />
      <FindYourPath />
      <FindYourTime />
      <InstructorSpotlight />
      <WhatYoullLearn />
      <RealJourneys />
      <ProgramFAQs />
      <BookingCTA />
    </main>
  );
}
