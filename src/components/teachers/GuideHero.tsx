"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import type { Instructor } from "@/constants/instructors";

interface GuideHeroProps {
  instructor: Instructor;
}

export function GuideHero({ instructor }: GuideHeroProps) {
  return (
    <section className="relative min-h-[70vh] flex items-end overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={instructor.heroImage}
          alt={instructor.name}
          fill
          sizes="100vw"
          className="object-cover object-top"
          preload
        />
      </div>

      {/* Gradients */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent pointer-events-none" />

      {/* Content */}
      <Container size="lg" className="relative z-10 pb-16 md:pb-24">
        {/* Breadcrumbs */}
        <div className="mb-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[10px] uppercase tracking-[0.15em] font-semibold text-white/50">
            <Link href="/" className="hover:text-white/80 transition-colors">Home</Link>
            <span>/</span>
            <Link href="/teachers" className="hover:text-white/80 transition-colors">Guides</Link>
            <span>/</span>
            <span className="text-white/70">{instructor.name}</span>
          </nav>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1], delay: 0.2 }}
        >
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-white/50 mb-4 block">
            Your Guide
          </span>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl text-white font-light tracking-tight leading-[1.1] mb-4">
            {instructor.name}
          </h1>
          <p className="font-body text-xs md:text-sm uppercase tracking-[0.15em] text-white/50 font-semibold mb-8">
            {instructor.specialty} · {instructor.experience}
          </p>
          <p className="font-display text-lg md:text-xl lg:text-2xl italic text-white/70 max-w-lg leading-relaxed">
            &ldquo;{instructor.quote}&rdquo;
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
