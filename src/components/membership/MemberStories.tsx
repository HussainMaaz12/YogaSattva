"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { FadeUp, StaggerContainer } from "@/lib/motion";

const STORIES = [
  {
    name: "Michael T.",
    tier: "All-Access Member",
    duration: "3 years",
    quote: "I initially joined for the physical workout. I stayed because of the people I met in the Tea Lounge. YogaSattva is my third place.",
    image: "/images/unsplash-1507003211169-0a1dd7228f2d.jpg"
  },
  {
    name: "Sarah & David L.",
    tier: "Studio Experience",
    duration: "2 years",
    quote: "Our Sunday morning class followed by tea has become the anchor of our week. The space just forces you to slow down.",
    image: "/images/unsplash-1544005313-94ddf0286df2.jpg"
  }
];

export function MemberStories() {
  return (
    <Section className="bg-bg-secondary/30 py-24 md:py-32">
      <Container size="lg">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-6 block">
            Community
          </span>
          <Heading level={2} className="mb-6 font-light tracking-tight">
            The people who make the space.
          </Heading>
        </div>

        <motion.div
          variants={StaggerContainer(0.1, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto"
        >
          {STORIES.map((story, i) => (
            <motion.div key={i} variants={FadeUp} className="bg-white p-8 md:p-12 rounded-sm border border-border/30 flex flex-col h-full">
              <span className="font-display text-6xl text-accent-gold/20 leading-none mb-6 block" aria-hidden="true">
                &ldquo;
              </span>
              <p className="font-display text-xl md:text-2xl text-text-primary leading-relaxed mb-10 flex-1">
                {story.quote}
              </p>
              
              <div className="flex items-center gap-4 border-t border-border/50 pt-6">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-border/50">
                  <Image src={story.image} alt={story.name} fill className="object-cover" sizes="48px" />
                </div>
                <div>
                  <span className="font-body text-sm font-semibold text-text-primary block mb-0.5">{story.name}</span>
                  <span className="font-body text-[10px] uppercase tracking-widest text-text-secondary">{story.tier} · {story.duration}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}
