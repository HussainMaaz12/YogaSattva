"use client";

import React from "react";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { FadeUp, StaggerContainer } from "@/lib/motion";
import { Star } from "lucide-react";
import type { Instructor } from "@/constants/instructors";

interface BestForProps {
  instructor: Instructor;
}

export function BestFor({ instructor }: BestForProps) {
  return (
    <Section className="bg-bg-secondary/30 py-16 md:py-24">
      <Container size="md">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-center">
          {/* Header */}
          <div className="w-full lg:w-1/3 text-center lg:text-left">
            <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-4 block">
              Outcomes
            </span>
            <h2 className="font-display text-3xl md:text-4xl tracking-tight text-text-primary">
              Best For
            </h2>
          </div>

          {/* Ratings */}
          <div className="w-full lg:w-2/3">
            <motion.div
              variants={StaggerContainer(0.1, 0.1)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-col gap-6"
            >
              {instructor.bestFor.map((rating, index) => (
                <motion.div
                  key={index}
                  variants={FadeUp}
                  className="flex items-center justify-between group"
                >
                  <span className="font-body text-sm md:text-base font-semibold text-text-primary">
                    {rating.label}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-4 h-4 md:w-5 md:h-5 transition-colors duration-300 ${
                          star <= rating.score
                            ? "fill-accent-gold text-accent-gold"
                            : "fill-transparent text-border/60"
                        }`}
                      />
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
