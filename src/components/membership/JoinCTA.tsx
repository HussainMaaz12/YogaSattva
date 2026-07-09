"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { FadeUp } from "@/lib/motion";

export function JoinCTA() {
  return (
    <section className="bg-bg-dark text-white py-32 md:py-40 relative overflow-hidden">
      {/* Subtle radial background */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 50%, rgba(200, 169, 126, 0.4) 0%, transparent 70%)",
        }}
      />

      <Container size="md" className="relative z-10">
        <motion.div
          variants={FadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-white/40 mb-8 block">
            Begin
          </span>

          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-light tracking-tight leading-[1.15] mb-8 max-w-2xl mx-auto">
            Become part of
            <br />
            <span className="italic text-accent-gold/80">the practice.</span>
          </h2>

          <p className="font-body text-sm md:text-base text-white/50 max-w-md mx-auto leading-relaxed mb-12">
            Choose the membership that aligns with your lifestyle. We look forward to welcoming you to the community.
          </p>

          <Button asChild size="lg" className="bg-accent-gold text-bg-dark hover:bg-accent-gold/90 group">
            <Link href="/book?type=membership">
              View Memberships
              <ArrowRight className="w-4 h-4 ml-2 transition-all duration-slow ease-spring group-hover:translate-x-2" />
            </Link>
          </Button>
        </motion.div>
      </Container>
    </section>
  );
}
