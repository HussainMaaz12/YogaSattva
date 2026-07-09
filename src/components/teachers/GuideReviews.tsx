"use client";

import React from "react";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { FadeUp, StaggerContainer } from "@/lib/motion";
import type { Instructor } from "@/constants/instructors";

interface GuideReviewsProps {
  instructor: Instructor;
}

export function GuideReviews({ instructor }: GuideReviewsProps) {
  if (!instructor.reviews || instructor.reviews.length === 0) return null;

  return (
    <Section className="bg-bg-secondary/30 py-24 md:py-32">
      <Container size="lg">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-6 block">
            Student Stories
          </span>
          <Heading level={2} className="mb-6 font-light tracking-tight">
            Journeys with {instructor.name.split(" ")[0]}
          </Heading>
        </div>

        {/* Reviews Grid */}
        <motion.div
          variants={StaggerContainer(0.15, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
        >
          {instructor.reviews.map((review, index) => (
            <motion.div
              key={index}
              variants={FadeUp}
              className="bg-white border border-border/30 rounded-sm p-8 md:p-10 flex flex-col h-full"
            >
              {/* Quotation Mark */}
              <span className="font-display text-5xl md:text-6xl text-accent-gold/30 leading-none mb-4 select-none" aria-hidden="true">
                &ldquo;
              </span>

              {/* Text */}
              <p className="font-body text-base md:text-lg text-text-primary leading-relaxed italic mb-8 flex-1">
                {review.text}
              </p>

              {/* Author */}
              <div className="pt-6 border-t border-border/50">
                <span className="font-body text-sm font-semibold text-text-primary block mb-1">
                  {review.name}
                </span>
                <span className="font-body text-[10px] uppercase tracking-widest text-text-secondary block">
                  {review.duration} journey
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}
