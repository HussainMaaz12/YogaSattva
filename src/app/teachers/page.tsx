import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { INSTRUCTORS } from "@/constants/instructors";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Guides | YogaSattva",
  description:
    "Meet the guides who will transform your practice. Handpicked for their depth of knowledge, warmth, and commitment to your journey.",
};

export default function TeachersPage() {
  return (
    <main className="min-h-screen bg-bg-primary text-text-primary">
      <Header />

      {/* Hero */}
      <section className="pt-32 md:pt-40 pb-16 md:pb-24">
        <Container size="lg">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Guides" }]} />
          <div className="mt-8 max-w-3xl">
            <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-6 block">
              Your Guides
            </span>
            <Heading level={1} className="mb-6 font-light">
              The people behind
              <br />
              <span className="italic">the practice.</span>
            </Heading>
            <Text variant="muted" className="text-sm md:text-base max-w-lg leading-relaxed">
              Every guide at YogaSattva has been handpicked for their depth of knowledge,
              warmth of presence, and commitment to your transformation.
            </Text>
          </div>
        </Container>
      </section>

      {/* Instructor Grid */}
      <section className="pb-32 md:pb-40">
        <Container size="lg">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {INSTRUCTORS.map((instructor) => (
              <Link
                key={instructor.id}
                href={`/teachers/${instructor.id}`}
                className="group block"
              >
                {/* Portrait */}
                <div className="relative aspect-[3/4] overflow-hidden rounded-sm mb-6">
                  <Image
                    src={instructor.image}
                    alt={instructor.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-[2000ms] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

                  {/* Quote on hover */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700">
                    <p className="font-display text-sm italic text-white/90 leading-relaxed">
                      &ldquo;{instructor.quote}&rdquo;
                    </p>
                  </div>
                </div>

                {/* Info */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-display text-xl md:text-2xl tracking-tight text-text-primary mb-1 group-hover:text-accent-sage-dark transition-colors duration-300">
                      {instructor.name}
                    </h2>
                    <span className="font-body text-[10px] uppercase tracking-[0.15em] text-text-secondary font-semibold block mb-2">
                      {instructor.specialty} · {instructor.experience}
                    </span>
                    <p className="font-body text-xs text-text-secondary leading-relaxed line-clamp-2">
                      {instructor.bio}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-text-secondary/30 group-hover:text-text-primary shrink-0 mt-2 transition-all duration-slow ease-spring group-hover:translate-x-2" />
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
