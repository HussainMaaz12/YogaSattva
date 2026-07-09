"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { FadeUp, StaggerContainer } from "@/lib/motion";
import type { Instructor } from "@/constants/instructors";

interface AtAGlanceProps {
  instructor: Instructor;
}

export function AtAGlance({ instructor }: AtAGlanceProps) {
  const stats = [
    { value: `${instructor.stats.yearsTeaching}`, label: "Years Teaching" },
    { value: instructor.stats.classesTaught, label: "Classes Taught" },
    { value: instructor.stats.studentsGuided, label: "Students Guided" },
    { value: instructor.stats.recommendRate, label: "Recommend" },
  ];

  return (
    <section className="py-16 md:py-20 bg-bg-secondary/30">
      <Container size="lg">
        <motion.div
          variants={StaggerContainer(0.1, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12"
        >
          {stats.map((stat, index) => (
            <motion.div key={index} variants={FadeUp} className="text-center">
              <span className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight text-text-primary block mb-2">
                {stat.value}
              </span>
              <span className="font-body text-[10px] uppercase tracking-[0.2em] text-text-secondary font-semibold">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
