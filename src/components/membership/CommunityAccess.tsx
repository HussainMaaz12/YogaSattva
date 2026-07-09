"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { FadeUp, StaggerContainer } from "@/lib/motion";

export function CommunityAccess() {
  return (
    <Section className="bg-bg-dark text-white py-24 md:py-32 overflow-hidden">
      <Container size="lg">
        {/* Header */}
        <div className="mb-16 md:mb-24 md:w-1/2">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-gold/80 mb-6 block">
            The Space
          </span>
          <Heading level={2} className="font-light tracking-tight text-white mb-6">
            A sanctuary designed for lingering.
          </Heading>
          <p className="font-body text-sm md:text-base text-white/60 leading-relaxed max-w-md">
            Your membership extends beyond the mat. Our physical spaces are built to encourage connection, rest, and preparation before you return to the world.
          </p>
        </div>

        {/* Storytelling Grid */}
        <motion.div
          variants={StaggerContainer(0.2, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center"
        >
          {/* Large Image - Left */}
          <motion.div variants={FadeUp} className="md:col-span-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm">
              <Image
                src="/images/unsplash-1544367567-0f2fcb009e0b.jpg"
                alt="YogaSattva Tea Lounge"
                fill
                sizes="(max-width: 768px) 100vw, 60vw"
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Context - Right */}
          <motion.div variants={FadeUp} className="md:col-span-5 flex flex-col gap-12">
            <div>
              <h3 className="font-display text-2xl tracking-tight text-white mb-3">
                The Member Lounge
              </h3>
              <p className="font-body text-sm text-white/60 leading-relaxed">
                Connect with fellow practitioners over complimentary herbal teas, sourced directly from Ayurvedic farms in Kerala. Quiet workspaces are available for those who need to transition slowly.
              </p>
            </div>
            
            <div className="relative aspect-square w-full overflow-hidden rounded-sm max-w-xs md:ml-auto">
              <Image
                src="/images/unsplash-1552674605-db6ffd4facb5.jpg"
                alt="Complimentary Setup"
                fill
                sizes="(max-width: 768px) 100vw, 30vw"
                className="object-cover"
              />
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </Section>
  );
}
