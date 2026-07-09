"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Container } from "@/components/ui/container";

export function RetreatsHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={containerRef} className="relative h-screen flex items-end pb-24 md:pb-32 overflow-hidden bg-bg-dark">
      {/* Background Video */}
      <motion.div style={{ y, opacity }} className="absolute inset-0 w-full h-full">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/images/unsplash-1518548419970-58e3b4079ab2.jpg"
          className="w-full h-full object-cover opacity-60"
        >
          <source src="/videos/hero2.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/20 to-transparent" />
      </motion.div>

      <Container size="lg" className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1], delay: 0.2 }}
        >
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-gold/80 mb-6 block">
            Immersive Journeys
          </span>
          <h1 className="font-display text-5xl md:text-7xl lg:text-[7rem] text-white font-light tracking-tight leading-[0.95] mb-8 max-w-4xl">
            Awaken
            <br />
            <span className="italic text-white/80">somewhere else.</span>
          </h1>
        </motion.div>
      </Container>
    </section>
  );
}
