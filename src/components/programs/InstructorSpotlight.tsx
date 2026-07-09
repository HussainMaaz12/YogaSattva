"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { INSTRUCTORS } from "@/constants/instructors";
import { FadeUp, StaggerContainer } from "@/lib/motion";

export function InstructorSpotlight() {
  return (
    <Section id="instructors" className="bg-bg-secondary/30 py-24 md:py-32">
      <Container size="lg">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-6 block">
            Your Guides
          </span>
          <Heading level={2} className="mb-6 font-light tracking-tight">
            Meet the teachers who
            <br className="hidden md:block" />
            change everything
          </Heading>
          <Text variant="muted" className="text-sm md:text-base max-w-lg mx-auto leading-relaxed">
            Every instructor at YogaSattva has been handpicked for their depth of knowledge,
            warmth of presence, and commitment to your transformation.
          </Text>
        </div>

        {/* Instructor Grid */}
        <motion.div
          variants={StaggerContainer(0.1, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {INSTRUCTORS.slice(0, 6).map((instructor) => (
            <motion.div
              key={instructor.id}
              variants={FadeUp}
              className="group"
            >
              <Link href={`/teachers/${instructor.id}`} className="block h-full">
              {/* Portrait */}
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm mb-6">
                <Image
                  src={instructor.image}
                  alt={instructor.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-[2000ms] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />

                {/* Quote overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700">
                  <p className="font-display text-sm italic text-white/90 leading-relaxed">
                    &ldquo;{instructor.quote}&rdquo;
                  </p>
                </div>
              </div>

              {/* Info */}
              <div>
                <h3 className="font-display text-xl md:text-2xl tracking-tight text-text-primary mb-1">
                  {instructor.name}
                </h3>
                <span className="font-body text-[10px] uppercase tracking-[0.15em] text-accent-sage-dark font-semibold block mb-3">
                  {instructor.specialty} · {instructor.experience}
                </span>
                <p className="font-body text-xs text-text-secondary leading-relaxed">
                  {instructor.bio}
                </p>
              </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}
