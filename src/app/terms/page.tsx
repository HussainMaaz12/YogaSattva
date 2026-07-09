import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Terms | YogaSattva",
  description: "YogaSattva booking, membership, and retreat terms.",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-bg-primary text-text-primary">
      <Header />
      <section className="pt-32 md:pt-40 pb-24 md:pb-32">
        <Container size="md">
          <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-6 block">
            Terms
          </span>
          <h1 className="font-display text-4xl md:text-6xl tracking-tight font-light mb-8">
            Terms of Use
          </h1>
          <div className="space-y-6 font-body text-sm md:text-base text-text-secondary leading-relaxed">
            <p>
              YogaSattva booking requests are not confirmed until a guide or studio coordinator contacts you with available times.
            </p>
            <p>
              Members are responsible for arriving fit to practice and informing guides of injuries, pregnancy, medical changes, or physical limitations.
            </p>
            <p>
              Retreat reservations require a separate written confirmation and payment schedule.
            </p>
          </div>
        </Container>
      </section>
    </main>
  );
}
