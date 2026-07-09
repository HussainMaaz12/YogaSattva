import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { MembershipHero } from "@/components/membership/MembershipHero";
import { MembershipPhilosophy } from "@/components/membership/MembershipPhilosophy";
import { ComparePlans } from "@/components/membership/ComparePlans";
import { MemberBenefits } from "@/components/membership/MemberBenefits";
import { CommunityAccess } from "@/components/membership/CommunityAccess";
import { MemberEvents } from "@/components/membership/MemberEvents";
import { DigitalLibrary } from "@/components/membership/DigitalLibrary";
import { MemberStories } from "@/components/membership/MemberStories";
import { MembershipFAQ } from "@/components/membership/MembershipFAQ";
import { JoinCTA } from "@/components/membership/JoinCTA";

export const metadata: Metadata = {
  title: "Membership | YogaSattva",
  description:
    "Join the YogaSattva community. Access our physical sanctuaries and global digital library.",
};

export default function MembershipPage() {
  return (
    <main className="min-h-screen bg-bg-primary text-text-primary">
      <Header />
      <MembershipHero />
      <MembershipPhilosophy />
      <ComparePlans />
      <MemberBenefits />
      <CommunityAccess />
      <MemberEvents />
      <DigitalLibrary />
      <MemberStories />
      <MembershipFAQ />
      <JoinCTA />
    </main>
  );
}
