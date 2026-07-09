"use client";

import React from "react";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { FadeUp } from "@/lib/motion";
import type { Instructor } from "@/constants/instructors";

interface GuideBioProps {
  instructor: Instructor;
}

export function GuideBio({ instructor }: GuideBioProps) {
  return (
    <Section className="bg-bg-primary py-24 md:py-32">
      <Container size="md">
        <motion.div
          variants={FadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          {/* My Story */}
          <div className="mb-16 md:mb-20">
            <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-6 block">
              My Story
            </span>
            <p className="font-body text-base md:text-lg text-text-secondary leading-relaxed">
              {instructor.story}
            </p>
          </div>

          {/* My Philosophy */}
          <div className="mb-16 md:mb-20 border-l-2 border-accent-gold/30 pl-8 md:pl-12">
            <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-6 block">
              My Philosophy
            </span>
            <blockquote className="font-display text-2xl md:text-3xl lg:text-4xl italic text-text-primary leading-snug tracking-tight">
              {instructor.philosophy}
            </blockquote>
          </div>

          {/* My Teaching Style */}
          <div className="mb-16 md:mb-20">
            <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-6 block">
              What You Will Experience
            </span>
            <p className="font-body text-base md:text-lg text-text-secondary leading-relaxed">
              {instructor.approach}
            </p>
          </div>

          {/* Credentials — secondary, not leading */}
          <div className="pt-12 border-t border-border/50">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-text-secondary mb-4 block">
                  Certifications
                </span>
                <ul className="flex flex-col gap-2">
                  {instructor.certifications.map((cert, i) => (
                    <li key={i} className="font-body text-sm text-text-primary">{cert}</li>
                  ))}
                </ul>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-text-secondary mb-4 block">
                  Specializations
                </span>
                <ul className="flex flex-col gap-2">
                  {instructor.specializations.map((spec, i) => (
                    <li key={i} className="font-body text-sm text-text-primary">{spec}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}
