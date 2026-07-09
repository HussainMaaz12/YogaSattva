import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Container } from "@/components/ui/container";
import { BookingForm } from "@/components/booking/BookingForm";
import Image from "next/image";

type Props = {
  searchParams: Promise<{
    program?: string;
    guide?: string;
    goal?: string;
    type?: string;
    membership?: string;
    event?: string;
  }>;
};

export const metadata: Metadata = {
  title: "Connect With Us Today | YogaSattva",
  description:
    "Request a first class, private session, retreat consultation, or membership conversation with YogaSattva.",
};

export default async function BookingPage({ searchParams }: Props) {
  const params = await searchParams;

  return (
    <main className="min-h-screen bg-bg-dark text-white relative">
      <Header />
      
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/images/unsplash-1506126613408-eca07ce68773.jpg" 
          alt="Yoga Studio Background" 
          fill
          className="object-cover opacity-40 mix-blend-overlay"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-bg-dark/80 via-bg-dark/50 to-bg-dark/95" />
      </div>

      <section className="relative z-10 pt-32 md:pt-48 pb-20 md:pb-28">
        <Container size="md">
          <div className="text-center max-w-4xl mx-auto mb-16 md:mb-24">
            <span className="text-[12px] md:text-sm uppercase tracking-[0.3em] font-semibold text-accent-sage mb-6 block">
              Your Journey Begins Here
            </span>
            <h1 className="font-display text-5xl md:text-7xl lg:text-[5rem] tracking-tighter text-white font-bold leading-[1.1] mb-8">
              CONNECT WITH US TODAY
            </h1>
            <p className="font-body text-lg md:text-xl text-white/80 leading-relaxed max-w-2xl mx-auto">
              Share what you need and we will route you to the practice, teacher, and time that perfectly aligns with your intentions.
            </p>
          </div>

          <BookingForm
            defaultProgram={params.program}
            defaultGuide={params.guide}
            defaultGoal={params.goal}
            defaultType={params.type ?? (params.membership ? "membership" : undefined)}
          />
        </Container>
      </section>
    </main>
  );
}
