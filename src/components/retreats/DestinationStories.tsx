"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { FadeUp } from "@/lib/motion";

export function DestinationStories() {
  return (
    <Section className="bg-bg-dark text-white py-24 md:py-32 overflow-hidden">
      <Container size="lg">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 md:mb-24">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-gold/80 mb-6 block">
            The Locations
          </span>
          <Heading level={2} className="font-light tracking-tight text-white">
            Curated environments for deep transformation.
          </Heading>
        </div>

        {/* Editorial Split */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
          <motion.div variants={FadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm">
              <Image
                src="/images/unsplash-1537996194471-e657df975ab4.jpg"
                alt="Bali Jungle"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </motion.div>
          
          <motion.div variants={FadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <h3 className="font-display text-4xl tracking-tight mb-6">The Jungle</h3>
            <p className="font-body text-base text-white/70 leading-relaxed mb-8">
              There is an undeniable energy in the heart of Bali. The air is thick with humidity and devotion. Here, the boundary between the internal and external world softens. Our chosen sanctuary sits on the edge of the Ayung River valley, surrounded by ancient banyan trees.
            </p>
            <p className="font-body text-base text-white/70 leading-relaxed">
              We return to this specific ridge year after year because the land itself demands surrender. It is loud with life, yet perfectly still.
            </p>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
