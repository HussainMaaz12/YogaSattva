"use client";

import React from "react";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { TESTIMONIALS } from "@/constants/testimonials";
import { FadeUp, StaggerContainer } from "@/lib/motion";

export function RealJourneys() {
  return (
    <Section id="stories" className="bg-bg-secondary/30 py-24 md:py-32">
      <Container size="lg">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-6 block">
            Real Journeys
          </span>
          <Heading level={2} className="mb-6 font-light tracking-tight">
            Stories from the mat
          </Heading>
          <Text variant="muted" className="text-sm md:text-base max-w-lg mx-auto leading-relaxed">
            Real transformations from real people. No actors. No scripts. Just practice.
          </Text>
        </div>

        {/* Testimonial Grid */}
        <motion.div
          variants={StaggerContainer(0.15, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
        >
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              variants={FadeUp}
              className={`bg-white border border-border/30 rounded-sm p-8 md:p-10 flex flex-col ${
                index === 0 ? "md:col-span-2" : ""
              }`}
            >
              {/* Large Quotation Mark */}
              <span className="font-display text-6xl md:text-7xl text-accent-gold/30 leading-none mb-4 select-none" aria-hidden="true">
                &ldquo;
              </span>

              {/* Quote */}
              <blockquote className="font-display text-xl md:text-2xl lg:text-3xl italic text-text-primary leading-snug tracking-tight mb-8 flex-1">
                {testimonial.quote}
              </blockquote>

              {/* Transformation */}
              <p className="font-body text-sm text-text-secondary leading-relaxed mb-8 border-l-2 border-accent-gold/30 pl-4">
                {testimonial.transformation}
              </p>

              {/* Attribution */}
              <div className="flex items-center justify-between pt-6 border-t border-border/50">
                <div>
                  <span className="font-body text-sm font-semibold text-text-primary block">
                    {testimonial.name}
                  </span>
                  <span className="font-body text-[10px] uppercase tracking-widest text-text-secondary">
                    {testimonial.journeyDuration} journey
                  </span>
                </div>
                <span className="text-[10px] uppercase tracking-[0.15em] font-semibold text-accent-sage-dark bg-accent-sage/10 px-3 py-1.5 rounded-sm">
                  {testimonial.goal}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}
