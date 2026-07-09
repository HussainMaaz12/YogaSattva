import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { JournalHero } from "@/components/journal/JournalHero";
import { JournalCategories } from "@/components/journal/JournalCategories";
import { LatestStories } from "@/components/journal/LatestStories";
import { CategoryHighlights } from "@/components/journal/CategoryHighlights";
import { Newsletter } from "@/components/journal/Newsletter";

export const metadata: Metadata = {
  title: "Journal | YogaSattva",
  description:
    "Musings on wellness, meditation, nutrition, and community. Written by the guides of YogaSattva.",
};

export default function JournalPage() {
  return (
    <main className="min-h-screen bg-[#FDFBF7] text-text-primary">
      <Header />
      <JournalHero />
      <JournalCategories />
      <LatestStories />
      <CategoryHighlights />
      <Newsletter />
    </main>
  );
}
