"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";

export function PhilosophyHero() {
  return (
    <section className="pt-40 pb-24 md:pt-56 md:pb-32 bg-bg-primary">
      <Container size="md">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
          className="text-center"
        >
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-10 block">
            Why We Exist
          </span>
          <h1 className="font-display text-5xl md:text-7xl lg:text-[7rem] tracking-tight text-text-primary mb-12 leading-[0.95] max-w-4xl mx-auto font-light">
            An antidote to the 
            <br />
            <span className="italic text-text-secondary">modern speed.</span>
          </h1>
          <p className="font-body text-base md:text-xl text-text-secondary leading-relaxed max-w-2xl mx-auto">
            We built YogaSattva because we needed a place to hide. A sanctuary where productivity is irrelevant and stillness is the only metric.
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
