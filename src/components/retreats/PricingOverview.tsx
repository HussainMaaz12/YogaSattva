"use client";

import React from "react";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { FadeUp } from "@/lib/motion";

export function PricingOverview() {
  return (
    <Section className="bg-bg-primary py-24 md:py-32">
      <Container size="md">
        <motion.div
          variants={FadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-6 block">
            The Investment
          </span>
          <h2 className="font-display text-4xl md:text-5xl tracking-tight text-text-primary font-light mb-8">
            Transparent Pricing
          </h2>
          <p className="font-body text-sm md:text-base text-text-secondary leading-relaxed mb-12">
            Our retreats are all-inclusive from the moment you arrive. We do not believe in hidden fees or surprise costs. The only thing you need to arrange is your flight.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            <div className="bg-white p-8 border border-border/30 rounded-sm">
              <h4 className="font-display text-xl text-text-primary mb-4">What&apos;s Included</h4>
              <ul className="flex flex-col gap-3 font-body text-sm text-text-secondary">
                <li>• All luxury accommodations</li>
                <li>• Daily organic farm-to-table meals</li>
                <li>• 2x daily yoga & meditation classes</li>
                <li>• Airport transfers on arrival/departure days</li>
                <li>• All scheduled workshops & ceremonies</li>
                <li>• Taxes and gratuities</li>
              </ul>
            </div>
            <div className="bg-white p-8 border border-border/30 rounded-sm">
              <h4 className="font-display text-xl text-text-primary mb-4">Not Included</h4>
              <ul className="flex flex-col gap-3 font-body text-sm text-text-secondary">
                <li>• International flights</li>
                <li>• Travel insurance (mandatory)</li>
                <li>• Optional spa treatments</li>
                <li>• Alcohol (unless specified)</li>
                <li>• Off-site excursions on free days</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}
