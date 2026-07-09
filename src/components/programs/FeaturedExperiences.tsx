"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { Button } from "@/components/ui/button";
import { PROGRAMS } from "@/constants/programs";
import { INSTRUCTORS } from "@/constants/instructors";
import { FadeUp, StaggerContainer } from "@/lib/motion";

export function FeaturedExperiences() {
  const featured = PROGRAMS.filter((p) => p.featured);

  return (
    <Section id="featured" className="bg-bg-primary py-24 md:py-32">
      <Container size="lg">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 md:mb-28">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-6 block">
            Featured Experiences
          </span>
          <Heading level={2} className="mb-6 font-light tracking-tight">
            Programs worth starting today
          </Heading>
          <Text variant="muted" className="text-sm md:text-base max-w-lg mx-auto leading-relaxed">
            Hand-selected by our instructors. These programs represent the best of YogaSattva
            — designed for transformation, not just participation.
          </Text>
        </div>

        {/* Editorial Split Layouts */}
        <motion.div
          variants={StaggerContainer(0.2, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-24 md:gap-32"
        >
          {featured.map((program, index) => {
            const instructor = INSTRUCTORS.find((i) => i.id === program.instructorId);
            const isReversed = index % 2 !== 0;

            return (
              <motion.div
                key={program.id}
                variants={FadeUp}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center ${isReversed ? "lg:direction-rtl" : ""}`}
              >
                {/* Image Side */}
                <div className={`relative aspect-[4/5] md:aspect-[3/4] overflow-hidden rounded-sm ${isReversed ? "lg:order-2" : ""}`}>
                  <Image
                    src={program.image}
                    alt={program.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  {/* Subtle overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                </div>

                {/* Content Side */}
                <div className={`flex flex-col justify-center ${isReversed ? "lg:order-1 lg:text-right lg:items-end" : ""}`}>
                  <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-4 block">
                    {program.yogaStyle} · {program.level}
                  </span>
                  <Heading level={3} className="text-3xl md:text-4xl lg:text-5xl tracking-tight mb-4">
                    {program.title}
                  </Heading>
                  <p className="font-display text-lg md:text-xl text-text-secondary italic mb-8">
                    {program.subtitle}
                  </p>
                  <Text variant="muted" className="text-sm leading-relaxed mb-8 max-w-md">
                    {program.description}
                  </Text>

                  {/* Meta row */}
                  <div className={`flex items-center gap-8 mb-10 ${isReversed ? "lg:flex-row-reverse" : ""}`}>
                    <div>
                      <span className="text-[9px] uppercase tracking-[0.2em] text-text-secondary font-semibold block mb-1">Duration</span>
                      <span className="font-body text-xs font-semibold text-text-primary">{program.duration}</span>
                    </div>
                    <div className="w-px h-8 bg-border" />
                    <div>
                      <span className="text-[9px] uppercase tracking-[0.2em] text-text-secondary font-semibold block mb-1">Intensity</span>
                      <span className="font-body text-xs font-semibold text-text-primary">{program.intensity}</span>
                    </div>
                    <div className="w-px h-8 bg-border" />
                    {instructor && (
                      <Link href={`/teachers/${instructor.id}`} className="flex items-center gap-3 group/teacher hover:opacity-80 transition-opacity">
                        <div className="relative w-8 h-8 rounded-full overflow-hidden border border-border/50">
                          <Image src={instructor.image} alt={instructor.name} fill className="object-cover" sizes="32px" />
                        </div>
                        <span className="font-body text-xs font-semibold text-text-primary group-hover/teacher:text-accent-sage-dark transition-colors">{instructor.name}</span>
                      </Link>
                    )}
                  </div>

                  <Button asChild className="w-fit group">
                    <Link href={program.ctaLink}>
                      {program.ctaText}
                      <ArrowRight className="w-4 h-4 ml-2 transition-all duration-slow ease-spring group-hover:translate-x-2" />
                    </Link>
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </Section>
  );
}
