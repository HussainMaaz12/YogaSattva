"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { FadeUp, StaggerContainer } from "@/lib/motion";

const PRINCIPLES = [
  {
    title: "Movement",
    description: "Not to change the body, but to understand it. Movement is the first language we speak.",
  },
  {
    title: "Nourishment",
    description: "Food is information. We prioritize seasonal, grounding ingredients that support nervous system regulation.",
  },
  {
    title: "Stillness",
    description: "The most difficult and most necessary practice. This is where integration happens.",
  },
];

export function WellnessPrinciples() {
  return (
    <Section className="bg-[#FDFBF7] py-24 md:py-32">
      <Container size="lg">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
          
          <motion.div
            variants={StaggerContainer(0.1, 0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col gap-12"
          >
            <div>
              <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-6 block">
                The Pillars
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-light tracking-tight leading-tight mb-8">
                A holistic approach to living well.
              </h2>
            </div>

            <div className="flex flex-col gap-8">
              {PRINCIPLES.map((principle, index) => (
                <motion.div key={index} variants={FadeUp} className="border-t border-border/30 pt-6">
                  <h4 className="font-display text-2xl text-text-primary mb-3">
                    {principle.title}
                  </h4>
                  <p className="font-body text-sm text-text-secondary leading-relaxed max-w-sm">
                    {principle.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={FadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm">
              <Image
                src="/images/unsplash-1599901860904-17e6ed7083a0.jpg"
                alt="Wellness Pillars"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </motion.div>

        </div>
      </Container>
    </Section>
  );
}
