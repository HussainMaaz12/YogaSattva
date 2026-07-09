import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Container } from "@/components/ui/container";
import { BookingForm } from "@/components/booking/BookingForm";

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
  title: "Book a Session | YogaSattva",
  description:
    "Request a first class, private session, retreat consultation, or membership conversation with YogaSattva.",
};

export default async function BookingPage({ searchParams }: Props) {
  const params = await searchParams;

  return (
    <main className="min-h-screen bg-bg-primary text-text-primary">
      <Header />
      <section className="pt-32 md:pt-40 pb-20 md:pb-28">
        <Container size="md">
          <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
            <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-6 block">
              Booking
            </span>
            <h1 className="font-display text-4xl md:text-6xl tracking-tight text-text-primary font-light mb-6">
              Begin with the right guide.
            </h1>
            <p className="font-body text-sm md:text-base text-text-secondary leading-relaxed">
              Share what you need and we will route you to the practice, teacher, and time that fits.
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
