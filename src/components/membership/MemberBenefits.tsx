"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, MonitorPlay as Play, Users, Coffee, BedDouble as Mat, Moon } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { FadeUp, StaggerContainer } from "@/lib/motion";
import { MEMBERSHIP_BENEFITS } from "@/constants/memberships";

const iconMap: Record<string, React.ReactNode> = {
  calendar: <Calendar className="w-6 h-6" />,
  mat: <Mat className="w-6 h-6" />,
  coffee: <Coffee className="w-6 h-6" />,
  users: <Users className="w-6 h-6" />,
  play: <Play className="w-6 h-6" />,
  moon: <Moon className="w-6 h-6" />,
};

export function MemberBenefits() {
  return (
    <Section className="bg-bg-primary py-24 md:py-32">
      <Container size="lg">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-6 block">
            The Details
          </span>
          <h2 className="font-display text-3xl md:text-4xl tracking-tight text-text-primary font-light">
            Privileges of Membership
          </h2>
        </div>

        {/* Benefits Grid */}
        <motion.div
          variants={StaggerContainer(0.1, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-8 max-w-5xl mx-auto"
        >
          {MEMBERSHIP_BENEFITS.map((benefit, i) => (
            <motion.div key={i} variants={FadeUp} className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full border border-border/50 flex items-center justify-center text-accent-gold mb-6">
                {iconMap[benefit.icon]}
              </div>
              <h3 className="font-body text-sm uppercase tracking-widest font-semibold text-text-primary mb-3">
                {benefit.title}
              </h3>
              <p className="font-body text-sm text-text-secondary leading-relaxed max-w-xs">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}
