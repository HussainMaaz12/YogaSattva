import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import type { Instructor } from "@/constants/instructors";

interface SimilarGuidesProps {
  guides: Instructor[];
}

export function SimilarGuides({ guides }: SimilarGuidesProps) {
  if (!guides || guides.length === 0) return null;

  return (
    <section className="py-24 md:py-32 bg-bg-primary border-t border-border/30">
      <Container size="lg">
        {/* Header */}
        <div className="mb-16 md:mb-20 text-center">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-4 block">
            Discover
          </span>
          <Heading level={2} className="font-light tracking-tight">
            You may also connect with
          </Heading>
        </div>

        {/* Guides Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {guides.map((guide) => (
            <Link
              key={guide.id}
              href={`/teachers/${guide.id}`}
              className="group block"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm mb-6">
                <Image
                  src={guide.image}
                  alt={guide.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-[2000ms] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-display text-xl tracking-tight text-text-primary group-hover:text-accent-sage-dark transition-colors duration-300">
                    {guide.name}
                  </h3>
                  <span className="font-body text-[10px] uppercase tracking-[0.15em] text-text-secondary font-semibold">
                    {guide.specialty}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-text-secondary/30 group-hover:text-text-primary transition-colors duration-300 group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
