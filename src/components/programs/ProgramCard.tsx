"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Activity, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { INSTRUCTORS } from "@/constants/instructors";
import type { Program } from "@/constants/programs";

interface ProgramCardProps {
  program: Program;
  variant?: "large" | "compact";
}

export function ProgramCard({ program, variant = "compact" }: ProgramCardProps) {
  const instructor = INSTRUCTORS.find((i) => i.id === program.instructorId);

  if (variant === "large") {
    return (
      <motion.div
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 bg-white border border-border/30 rounded-sm overflow-hidden"
      >
        {/* Image */}
        <div className="relative aspect-[4/3] lg:aspect-auto overflow-hidden">
          <Image
            src={program.image}
            alt={program.title}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
        </div>

        {/* Content */}
        <div className="p-8 md:p-12 flex flex-col justify-center">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-3 block">
            {program.yogaStyle} · {program.level}
          </span>
          <h3 className="font-display text-3xl md:text-4xl tracking-tight text-text-primary mb-2">
            {program.title}
          </h3>
          <p className="font-display text-base italic text-text-secondary mb-6">
            {program.subtitle}
          </p>
          <p className="font-body text-sm text-text-secondary leading-relaxed mb-8">
            {program.description}
          </p>

          {/* Highlights */}
          <ul className="flex flex-col gap-2.5 mb-8">
            {program.highlights.map((h, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-accent-sage-dark shrink-0 mt-[2px]" />
                <span className="font-body text-xs text-text-secondary">{h}</span>
              </li>
            ))}
          </ul>

          {/* Meta + CTA */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-border/50">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-accent-gold" />
                <span className="text-[10px] font-semibold uppercase tracking-wider">{program.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <Activity className="w-3.5 h-3.5 text-accent-gold" />
                <span className="text-[10px] font-semibold uppercase tracking-wider">{program.intensity}</span>
              </div>
              {instructor && (
                <Link href={`/teachers/${instructor.id}`} className="flex items-center gap-2 group/teacher hover:opacity-80 transition-opacity">
                  <div className="relative w-6 h-6 rounded-full overflow-hidden border border-border/50">
                    <Image src={instructor.image} alt={instructor.name} fill className="object-cover" sizes="24px" />
                  </div>
                  <span className="text-[10px] font-semibold group-hover/teacher:text-accent-sage-dark transition-colors">{instructor.name}</span>
                </Link>
              )}
            </div>
            <Button asChild size="sm" className="w-fit group">
              <Link href={program.ctaLink}>
                {program.ctaText}
                <ArrowRight className="w-3.5 h-3.5 ml-2 transition-all duration-slow ease-spring group-hover:translate-x-2" />
              </Link>
            </Button>
          </div>
        </div>
      </motion.div>
    );
  }

  // Compact variant
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
      className="group bg-white border border-border/30 rounded-sm overflow-hidden flex flex-col"
    >
      {/* Image */}
      <div className="relative aspect-[3/2] overflow-hidden">
        <Image
          src={program.image}
          alt={program.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-[1500ms] group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
        <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-[9px] uppercase tracking-[0.15em] font-semibold px-3 py-1.5 rounded-sm">
          {program.yogaStyle}
        </span>
      </div>

      {/* Content */}
      <div className="p-6 md:p-8 flex flex-col flex-1">
        <h3 className="font-display text-xl md:text-2xl tracking-tight text-text-primary mb-1.5">
          {program.title}
        </h3>
        <p className="font-display text-sm italic text-text-secondary mb-4">
          {program.subtitle}
        </p>

        <div className="flex items-center gap-4 text-[10px] uppercase tracking-wider font-semibold text-text-secondary mb-6">
          <span>{program.duration}</span>
          <span className="w-1 h-1 rounded-full bg-border" />
          <span>{program.level}</span>
          <span className="w-1 h-1 rounded-full bg-border" />
          <span>{program.intensity}</span>
        </div>

        {instructor && (
          <Link href={`/teachers/${instructor.id}`} className="flex items-center gap-3 mt-auto pt-6 border-t border-border/50 group/teacher hover:opacity-80 transition-opacity">
            <div className="relative w-8 h-8 rounded-full overflow-hidden border border-border/50">
              <Image src={instructor.image} alt={instructor.name} fill className="object-cover" sizes="32px" />
            </div>
            <div>
              <span className="font-body text-xs font-semibold text-text-primary block group-hover/teacher:text-accent-sage-dark transition-colors">{instructor.name}</span>
              <span className="font-body text-[10px] text-text-secondary">{instructor.specialty}</span>
            </div>
          </Link>
        )}
      </div>
    </motion.div>
  );
}
