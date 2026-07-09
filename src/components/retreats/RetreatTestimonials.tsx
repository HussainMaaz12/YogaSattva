"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { FadeUp } from "@/lib/motion";
import { RETREATS } from "@/constants/retreats";

export function RetreatTestimonials() {
  const testimonials = RETREATS[0].testimonials; // Bali testimonials

  return (
    <Section className="relative py-32 md:py-48 flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/unsplash-1518548419970-58e3b4079ab2.jpg"
          alt="Retreat Experience"
          fill
          sizes="100vw"
          className="object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
      </div>

      <Container size="md" className="relative z-10">
        <motion.div
          variants={FadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="font-display text-6xl text-accent-gold/40 leading-none mb-6 block" aria-hidden="true">
            &ldquo;
          </span>
          <h3 className="font-display text-2xl md:text-4xl text-white tracking-tight leading-relaxed mb-8 max-w-3xl mx-auto">
            {testimonials[0].quote}
          </h3>
          <p className="font-body text-[10px] uppercase tracking-widest text-white/60 font-semibold">
            — {testimonials[0].author}
          </p>
        </motion.div>
      </Container>
    </Section>
  );
}
