import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { PhilosophyHero } from "@/components/philosophy/PhilosophyHero";
import { FounderPhilosophy } from "@/components/philosophy/FounderPhilosophy";
import { StudioValues } from "@/components/philosophy/StudioValues";
import { TheTimeline } from "@/components/philosophy/TheTimeline";
import { WellnessPrinciples } from "@/components/philosophy/WellnessPrinciples";
import { ClosingImage } from "@/components/philosophy/ClosingImage";

export const metadata: Metadata = {
  title: "Philosophy | YogaSattva",
  description:
    "The origin story and core values of YogaSattva. A space dedicated purely to the practice.",
};

export default function PhilosophyPage() {
  return (
    <main className="min-h-screen bg-bg-primary text-text-primary">
      <Header />
      <PhilosophyHero />
      <FounderPhilosophy />
      <StudioValues />
      <TheTimeline />
      <WellnessPrinciples />
      <ClosingImage />
    </main>
  );
}
