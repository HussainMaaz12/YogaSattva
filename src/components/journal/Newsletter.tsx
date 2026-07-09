"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { FadeUp } from "@/lib/motion";

export function Newsletter() {
  return (
    <Section className="bg-bg-dark text-white py-32 md:py-40">
      <Container size="sm" className="relative z-10">
        <motion.div
          variants={FadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-gold mb-8 block">
            Letters from the Sanctuary
          </span>

          <h2 className="font-display text-4xl md:text-5xl font-light tracking-tight leading-[1.15] mb-8">
            Quiet thoughts for a noisy world.
          </h2>

          <p className="font-body text-sm md:text-base text-white/60 leading-relaxed mb-12">
            Once a month, we send an editorial newsletter featuring our latest journal entries, guide reflections, and early access to retreat bookings.
          </p>

          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 bg-transparent border-b border-white/30 text-white placeholder:text-white/40 focus:outline-none focus:border-accent-gold pb-3 font-body text-sm transition-colors rounded-none"
              required
            />
            <button
              type="submit"
              className="group flex items-center justify-center gap-2 text-[10px] uppercase tracking-widest font-semibold text-accent-gold sm:pb-3 hover:text-white transition-colors"
            >
              Subscribe
              <ArrowRight className="w-4 h-4 transition-all duration-slow ease-spring group-hover:translate-x-2" />
            </button>
          </form>
        </motion.div>
      </Container>
    </Section>
  );
}
