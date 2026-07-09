"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Button } from "@/components/ui/button";
import { FadeUp, StaggerContainer } from "@/lib/motion";
import { Check } from "lucide-react";
import { MEMBERSHIP_TIERS } from "@/constants/memberships";

export function ComparePlans() {
  return (
    <Section id="memberships" className="bg-bg-secondary/30 py-24 md:py-32">
      <Container size="lg">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-6 block">
            Invitations
          </span>
          <Heading level={2} className="mb-6 font-light tracking-tight">
            Choose your path
          </Heading>
        </div>

        {/* Tiers Grid */}
        <motion.div
          variants={StaggerContainer(0.1, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start max-w-6xl mx-auto"
        >
          {MEMBERSHIP_TIERS.map((tier) => (
            <motion.div
              key={tier.id}
              variants={FadeUp}
              className={`relative bg-white p-8 md:p-10 rounded-sm border ${
                tier.isPopular ? "border-accent-gold shadow-subtle" : "border-border/30"
              } flex flex-col h-full`}
            >
              {tier.isPopular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent-gold text-bg-dark text-[9px] uppercase tracking-widest font-semibold px-4 py-1.5 rounded-sm">
                  Signature
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="font-display text-2xl tracking-tight text-text-primary mb-3">
                  {tier.name}
                </h3>
                <p className="font-body text-sm text-text-secondary leading-relaxed min-h-[60px]">
                  {tier.description}
                </p>
              </div>

              <div className="mb-8 flex items-end gap-2">
                <span className="font-display text-4xl text-text-primary leading-none">
                  {tier.price}
                </span>
                <span className="font-body text-[10px] uppercase tracking-widest text-text-secondary font-semibold pb-1">
                  / {tier.billingPeriod}
                </span>
              </div>

              <div className="flex-1">
                <ul className="flex flex-col gap-4 mb-10">
                  {tier.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-accent-sage-dark shrink-0 mt-[2px]" />
                      <span className="font-body text-sm text-text-primary leading-snug">
                        {benefit}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                asChild
                className={`w-full ${
                  tier.isPopular
                    ? "bg-text-primary text-white hover:bg-text-secondary"
                    : "bg-transparent border border-border/50 text-text-primary hover:border-text-primary"
                }`}
              >
                <Link href={`/book?type=membership&membership=${tier.id}`}>Apply for Membership</Link>
              </Button>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}
