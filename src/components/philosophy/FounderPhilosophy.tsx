"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { FadeUp } from "@/lib/motion";

export function FounderPhilosophy() {
  return (
    <Section className="bg-bg-primary pb-24 md:pb-32 overflow-hidden">
      <Container size="lg">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
          
          <motion.div
            variants={FadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="order-2 md:order-1"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm max-w-md mx-auto md:mx-0">
              <Image
                src="/images/unsplash-1545205597-3d9d02c29597.jpg"
                alt="Founder Elena Rossi"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/5 mix-blend-multiply" />
            </div>
          </motion.div>

          <motion.div
            variants={FadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="order-1 md:order-2"
          >
            <span className="font-display text-8xl text-accent-gold/40 leading-none mb-4 block" aria-hidden="true">
              &ldquo;
            </span>
            <h3 className="font-display text-3xl md:text-5xl text-text-primary tracking-tight leading-tight mb-8">
              Yoga is not a workout. It is an excavation.
            </h3>
            <p className="font-body text-base text-text-secondary leading-relaxed mb-8 max-w-md">
              I spent ten years treating my practice like a performance. I wanted to achieve the poses, sweat the most, and prove my flexibility. But real transformation didn&apos;t happen until I stopped performing and started listening.
            </p>
            <p className="font-body text-base text-text-secondary leading-relaxed mb-10 max-w-md">
              YogaSattva is designed for listening. We stripped away the mirrors, the loud music, and the competitive atmosphere so you can actually hear what your body is trying to tell you.
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-px bg-accent-sage-dark" />
              <span className="font-body text-xs uppercase tracking-[0.2em] text-text-primary font-semibold">
                Elena Rossi, Founder
              </span>
            </div>
          </motion.div>

        </div>
      </Container>
    </Section>
  );
}
