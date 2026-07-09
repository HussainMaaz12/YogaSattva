import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Privacy | YogaSattva",
  description: "YogaSattva privacy commitments for inquiries, bookings, and membership communications.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-bg-primary text-text-primary">
      <Header />
      <section className="pt-32 md:pt-40 pb-24 md:pb-32">
        <Container size="md">
          <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-6 block">
            Privacy
          </span>
          <h1 className="font-display text-4xl md:text-6xl tracking-tight font-light mb-8">
            Privacy Policy
          </h1>
          <div className="space-y-6 font-body text-sm md:text-base text-text-secondary leading-relaxed">
            <p>
              YogaSattva collects inquiry and booking details only to recommend programs, guide sessions, manage memberships, and respond to retreat requests.
            </p>
            <p>
              We do not sell personal information. Wellness notes are treated as sensitive context and shared only with the team members needed to support your practice.
            </p>
            <p>
              You may request updates or deletion of your information by contacting hello@yogasattva.com.
            </p>
          </div>
        </Container>
      </section>
    </main>
  );
}
