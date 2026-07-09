"use client";

import React from "react";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { FadeUp } from "@/lib/motion";

export function MembershipPhilosophy() {
  return (
    <Section className="bg-bg-primary py-24 md:py-32">
      <Container size="md">
        <motion.div
          variants={FadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-8 block">
            Our Philosophy
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl tracking-tight text-text-primary leading-[1.2] mb-10">
            We believe that consistency requires an environment that{" "}
            <span className="italic">pulls you in</span>, rather than one you have to force yourself to visit.
          </h2>
          <div className="w-px h-16 bg-accent-gold/40 mx-auto mb-10" />
          <p className="font-body text-base md:text-lg text-text-secondary leading-relaxed">
            YogaSattva is designed as a sanctuary from the noise of modern life. When you become a member, you are not buying classes — you are investing in a dedicated space for your own evolution. A place where the lighting is soft, the community is warm, and the outside world fades away.
          </p>
        </motion.div>
      </Container>
    </Section>
  );
}
