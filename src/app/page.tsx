import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/home/Hero";
import { JourneySelector } from "@/components/home/JourneySelector";
import { WellnessConsultation } from "@/components/home/WellnessConsultation";

export default function Home() {
  return (
    <main className="min-h-screen bg-bg-primary text-text-primary">
      <Header />
      <Hero />
      <JourneySelector />
      <WellnessConsultation />
    </main>
  );
}
