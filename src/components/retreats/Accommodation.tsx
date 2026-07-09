"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { FadeUp, StaggerContainer } from "@/lib/motion";
import { RETREATS } from "@/constants/retreats";

export function Accommodation() {
  const baliAccommodations = RETREATS[0].accommodations;

  return (
    <Section className="bg-bg-secondary/30 py-24 md:py-32">
      <Container size="lg">
        {/* Header */}
        <div className="mb-16 md:mb-20">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-6 block">
            The Spaces
          </span>
          <Heading level={2} className="font-light tracking-tight text-text-primary max-w-2xl">
            Where you will rest.
          </Heading>
        </div>

        {/* Accommodation Grid */}
        <motion.div
          variants={StaggerContainer(0.1, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12"
        >
          {baliAccommodations.map((room, i) => (
            <motion.div key={i} variants={FadeUp} className="group cursor-pointer">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm mb-6 bg-border/20">
                <Image
                  src={room.image}
                  alt={room.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-[2000ms] group-hover:scale-105"
                />
              </div>
              <h3 className="font-display text-2xl tracking-tight text-text-primary mb-3">
                {room.name}
              </h3>
              <p className="font-body text-sm text-text-secondary leading-relaxed max-w-md">
                {room.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}
