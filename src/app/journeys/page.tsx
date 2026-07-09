import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Container } from "@/components/ui/container";
import { JourneyPlanner } from "@/components/journeys/JourneyPlanner";

type Props = {
  searchParams: Promise<{ intent?: string }>;
};

export const metadata: Metadata = {
  title: "Journeys | YogaSattva",
  description:
    "Find the YogaSattva practice path that matches your goal, schedule, guide preference, and energy.",
};

export default async function JourneysPage({ searchParams }: Props) {
  const { intent } = await searchParams;

  return (
    <main className="min-h-screen bg-bg-primary text-text-primary">
      <Header />
      <section className="relative min-h-[78vh] flex items-end overflow-hidden bg-bg-dark text-white">
        <Image
          src="/images/unsplash-1528319725582-ddc096101511.jpg"
          alt="Quiet YogaSattva meditation room at sunrise"
          fill
          preload
          sizes="100vw"
          className="object-cover opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/25 to-bg-dark/10" />
        <Container size="lg" className="relative z-10 pb-16 md:pb-24">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-white/60 mb-6 block">
            Find Your Path
          </span>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-light tracking-tight leading-[1.05] max-w-4xl mb-8">
            A practice designed around
            <br />
            <span className="italic text-white/80">what you need now.</span>
          </h1>
          <p className="font-body text-sm md:text-base text-white/70 leading-relaxed max-w-xl">
            Start with a goal, meet the right guide, and move toward a booking without getting lost in class names.
          </p>
        </Container>
      </section>

      <JourneyPlanner initialIntent={intent} />
    </main>
  );
}
