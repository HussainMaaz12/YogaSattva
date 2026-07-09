"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { ChevronDown } from "lucide-react";

export function ProgramsHero() {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative h-[70vh] min-h-[500px] flex items-end overflow-hidden">
      {/* Fallback image, visible before video loads and for reduced-motion users */}
      <Image
        src="/images/unsplash-1518611012118-696072aa579a.jpg"
        alt="Quiet YogaSattva studio prepared for morning practice"
        fill
        preload
        sizes="100vw"
        className={`absolute inset-0 object-cover transition-opacity duration-[2000ms] ${
          isVideoLoaded && !shouldReduceMotion ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Video Background */}
      {!shouldReduceMotion && (
        <video
          autoPlay
          muted
          loop
          playsInline
          onCanPlay={() => setIsVideoLoaded(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[2000ms] ${isVideoLoaded ? "opacity-100" : "opacity-0"}`}
          aria-hidden="true"
          preload="auto"
        >
          <source src="/videos/journey-preview.mp4" type="video/mp4" />
        </video>
      )}

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent pointer-events-none" />

      {/* Content */}
      <Container size="lg" className="relative z-10 pb-16 md:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1], delay: 0.3 }}
        >
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-white/60 mb-6 block">
            Programs
          </span>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl text-white font-light tracking-tight leading-[1.1] max-w-3xl mb-6">
            Find the practice that
            <br />
            <span className="italic">finds you.</span>
          </h1>
          <p className="font-body text-sm md:text-base text-white/60 max-w-lg leading-relaxed">
            Every body is different. Every goal is personal. Discover programs curated
            around what you want to achieve — not what style you already know.
          </p>
        </motion.div>
      </Container>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown className="w-5 h-5" />
      </motion.div>
    </section>
  );
}
