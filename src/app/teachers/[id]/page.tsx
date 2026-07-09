import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { INSTRUCTORS } from "@/constants/instructors";
import { GuideHero } from "@/components/teachers/GuideHero";
import { WhoYoullThriveWith } from "@/components/teachers/WhoYoullThriveWith";
import { AtAGlance } from "@/components/teachers/AtAGlance";
import { GuideBio } from "@/components/teachers/GuideBio";
import { BestFor } from "@/components/teachers/BestFor";
import { PracticeTogether } from "@/components/teachers/PracticeTogether";
import { GuideReviews } from "@/components/teachers/GuideReviews";
import { SimilarGuides } from "@/components/teachers/SimilarGuides";
import { GuideBookingCTA } from "@/components/teachers/GuideBookingCTA";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
  return INSTRUCTORS.map((instructor) => ({
    id: instructor.id,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const instructor = INSTRUCTORS.find((i) => i.id === id);
  if (!instructor) return { title: "Guide Not Found | YogaSattva" };

  return {
    title: `${instructor.name} | YogaSattva Guides`,
    description: instructor.bio,
  };
}

export default async function TeacherDetailPage({ params }: Props) {
  const { id } = await params;
  const instructor = INSTRUCTORS.find((i) => i.id === id);

  if (!instructor) {
    notFound();
  }

  const similarGuides = INSTRUCTORS.filter((i) => i.id !== instructor.id).slice(0, 3);

  return (
    <main className="min-h-screen bg-bg-primary text-text-primary">
      <Header />
      <GuideHero instructor={instructor} />
      <WhoYoullThriveWith instructor={instructor} />
      <AtAGlance instructor={instructor} />
      <GuideBio instructor={instructor} />
      <BestFor instructor={instructor} />
      <PracticeTogether instructor={instructor} />
      <GuideReviews instructor={instructor} />
      <SimilarGuides guides={similarGuides} />
      <GuideBookingCTA instructor={instructor} />
    </main>
  );
}
