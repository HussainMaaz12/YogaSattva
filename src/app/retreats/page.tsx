import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { RetreatsHero } from "@/components/retreats/RetreatsHero";
import { FeaturedRetreats } from "@/components/retreats/FeaturedRetreats";
import { DestinationStories } from "@/components/retreats/DestinationStories";
import { Accommodation } from "@/components/retreats/Accommodation";
import { DailySchedule } from "@/components/retreats/DailySchedule";
import { RetreatGallery } from "@/components/retreats/RetreatGallery";
import { RetreatTestimonials } from "@/components/retreats/RetreatTestimonials";
import { PricingOverview } from "@/components/retreats/PricingOverview";
import { RetreatFAQ } from "@/components/retreats/RetreatFAQ";
import { ReserveCTA } from "@/components/retreats/ReserveCTA";

export const metadata: Metadata = {
  title: "Retreats | YogaSattva",
  description:
    "Immersive journeys in breathtaking locations. Transform your practice in Bali, Tuscany, and beyond.",
};

export default function RetreatsPage() {
  return (
    <main className="min-h-screen bg-bg-primary text-text-primary">
      <Header />
      <RetreatsHero />
      <FeaturedRetreats />
      <DestinationStories />
      <Accommodation />
      <DailySchedule />
      <RetreatGallery />
      <RetreatTestimonials />
      <PricingOverview />
      <RetreatFAQ />
      <ReserveCTA />
    </main>
  );
}
