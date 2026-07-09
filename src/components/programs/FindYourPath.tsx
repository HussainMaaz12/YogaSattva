"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { ProgramCard } from "./ProgramCard";
import { PROGRAMS, GOALS } from "@/constants/programs";
import type { WellnessGoal } from "@/constants/programs";

export function FindYourPath() {
  const [selectedGoal, setSelectedGoal] = useState<WellnessGoal>("Begin Yoga");

  const goalMeta = GOALS.find((g) => g.id === selectedGoal)!;

  const filteredPrograms = useMemo(
    () => PROGRAMS.filter((p) => p.goals.includes(selectedGoal)),
    [selectedGoal]
  );

  return (
    <Section id="find-your-path" className="bg-bg-secondary/40 py-24 md:py-32">
      <Container size="lg">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-6 block">
            Find Your Path
          </span>
          <Heading level={2} className="mb-6 font-light tracking-tight">
            What brings you here today?
          </Heading>
          <Text variant="muted" className="text-sm md:text-base max-w-lg mx-auto leading-relaxed">
            Select your goal. We will recommend the programs, instructors, and schedule
            that match your intention.
          </Text>
        </div>

        {/* Goal Selector — Premium Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-4 mb-16 md:mb-20">
          {GOALS.map((goal) => {
            const isActive = selectedGoal === goal.id;
            return (
              <button
                key={goal.id}
                onClick={() => setSelectedGoal(goal.id)}
                className={`relative group text-left p-5 md:p-6 rounded-sm border transition-all duration-500 ease-smooth focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent ${
                  isActive
                    ? "bg-white border-border shadow-subtle"
                    : "bg-transparent border-border/30 hover:border-border/60 hover:bg-white/50"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeGoal"
                    className="absolute inset-0 bg-white border border-border rounded-sm shadow-subtle"
                    transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                    style={{ zIndex: 0 }}
                  />
                )}
                <span className="relative z-10 block">
                  <span className="text-2xl mb-3 block">{goal.emoji}</span>
                  <span className={`font-body text-sm font-semibold block mb-1 transition-colors duration-300 ${isActive ? "text-text-primary" : "text-text-primary/60"}`}>
                    {goal.headline}
                  </span>
                  <span className={`font-body text-[10px] text-text-secondary transition-opacity duration-300 ${isActive ? "opacity-100" : "opacity-50"}`}>
                    {goal.subheadline}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Hero Statement */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedGoal}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
            className="text-center mb-16"
          >
            <p className="font-display text-2xl md:text-3xl lg:text-4xl italic text-text-secondary/70 tracking-tight">
              &ldquo;{goalMeta.heroStatement}&rdquo;
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Filtered Programs — Asymmetric Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedGoal}
            initial={{ opacity: 0, scale: 0.98, filter: "blur(6px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.98, filter: "blur(6px)" }}
            transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
          >
            {filteredPrograms.length > 0 && (
              <div className="flex flex-col gap-8">
                {/* First program — large editorial card */}
                <ProgramCard program={filteredPrograms[0]} variant="large" />

                {/* Remaining programs — compact grid */}
                {filteredPrograms.length > 1 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredPrograms.slice(1).map((program) => (
                      <ProgramCard key={program.id} program={program} variant="compact" />
                    ))}
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </Container>
    </Section>
  );
}
