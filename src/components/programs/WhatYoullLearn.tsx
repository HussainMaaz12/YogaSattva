"use client";

import React from "react";
import { motion } from "framer-motion";
import { Compass, Wind, BookOpen, Brain, Heart, Layers } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { FadeUp, StaggerContainer } from "@/lib/motion";

const LEARNINGS = [
  {
    icon: <Compass className="w-6 h-6" />,
    title: "Alignment & Posture",
    description: "Learn how to position your body safely and effectively in every posture. Precision prevents injury and deepens results.",
  },
  {
    icon: <Wind className="w-6 h-6" />,
    title: "Breathwork (Pranayama)",
    description: "Master the ancient science of breath control. Regulate your nervous system, increase energy, and cultivate focus.",
  },
  {
    icon: <BookOpen className="w-6 h-6" />,
    title: "Yoga Philosophy",
    description: "Explore the ethical and spiritual foundations of yoga — the Yamas, Niyamas, and the eight-limbed path.",
  },
  {
    icon: <Brain className="w-6 h-6" />,
    title: "Anatomy & Movement",
    description: "Understand how your body moves. Our instructors teach the biomechanics behind every posture so you move with intention.",
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: "Meditation & Mindfulness",
    description: "Develop a meditation practice that extends beyond the mat. Build resilience, presence, and emotional intelligence.",
  },
  {
    icon: <Layers className="w-6 h-6" />,
    title: "Intelligent Sequencing",
    description: "Learn how classes are structured — warm-up, peak, cool-down — so you can build your own home practice with confidence.",
  },
];

export function WhatYoullLearn() {
  return (
    <Section id="learn" className="bg-bg-primary py-24 md:py-32">
      <Container size="lg">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-6 block">
            Curriculum
          </span>
          <Heading level={2} className="mb-6 font-light tracking-tight">
            What you will learn
          </Heading>
          <Text variant="muted" className="text-sm md:text-base max-w-lg mx-auto leading-relaxed">
            More than postures. Our programs teach a complete system of movement,
            breath, philosophy, and self-awareness.
          </Text>
        </div>

        {/* Learning Grid */}
        <motion.div
          variants={StaggerContainer(0.1, 0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12 md:gap-y-16 max-w-4xl mx-auto"
        >
          {LEARNINGS.map((item, index) => (
            <motion.div
              key={index}
              variants={FadeUp}
              className="flex gap-6"
            >
              <div className="shrink-0 w-12 h-12 flex items-center justify-center text-accent-sage-dark">
                {item.icon}
              </div>
              <div>
                <h3 className="font-display text-xl md:text-2xl tracking-tight text-text-primary mb-3">
                  {item.title}
                </h3>
                <p className="font-body text-sm text-text-secondary leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}
