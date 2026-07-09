"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";

export function MembershipHero() {
  return (
    <section className="relative min-h-[85vh] flex items-end pb-24 md:pb-32 overflow-hidden bg-bg-dark">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/unsplash-1545389336-cf090694435e.jpg"
          alt="YogaSattva Sanctuary"
          fill
          sizes="100vw"
          className="object-cover opacity-60"
          preload
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/20 to-transparent" />
      </div>

      <Container size="lg" className="relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
          className="max-w-4xl mx-auto"
        >
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-gold/80 mb-6 block">
            Membership
          </span>
          <h1 className="font-display text-5xl md:text-6xl lg:text-8xl text-white font-light tracking-tight leading-[1.1] mb-8">
            Find your center.
            <br />
            <span className="italic text-white/80">Find your community.</span>
          </h1>
          <p className="font-body text-sm md:text-base text-white/60 max-w-lg mx-auto leading-relaxed">
            More than just access to classes. A membership at YogaSattva is a commitment to yourself, supported by a space designed for transformation.
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
