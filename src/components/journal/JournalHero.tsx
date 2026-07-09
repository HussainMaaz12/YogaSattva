"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { ARTICLES } from "@/constants/journal";

export function JournalHero() {
  const featured = ARTICLES.find((a) => a.isFeatured) || ARTICLES[0];

  return (
    <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-[#FDFBF7]">
      <Container size="lg">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h1 className="font-display text-5xl md:text-7xl lg:text-[7rem] tracking-tight text-text-primary mb-6">
            The Journal
          </h1>
          <p className="font-display italic text-lg md:text-xl text-text-secondary">
            Essays on practice, philosophy, and the art of slowing down.
          </p>
        </div>

        {/* Featured Article */}
        <Link href={`/journal/${featured.id}`} className="group block">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
            className="relative"
          >
            {/* Massive Image */}
            <div className="relative aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden rounded-sm mb-8 md:mb-12">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                preload
                sizes="100vw"
                className="object-cover transition-transform duration-[2000ms] group-hover:scale-105"
              />
            </div>

            {/* Typography focused text block underneath */}
            <div className="max-w-4xl mx-auto text-center px-4 md:px-0">
              <div className="flex items-center justify-center gap-3 text-[10px] uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-4">
                <span>{featured.category}</span>
                <span className="w-1 h-1 rounded-full bg-accent-gold" />
                <span>{featured.date}</span>
              </div>

              <h2 className="font-display text-3xl md:text-5xl lg:text-6xl tracking-tight text-text-primary mb-6 group-hover:text-accent-sage-dark transition-colors duration-500 leading-tight">
                {featured.title}
              </h2>

              <p className="font-body text-base md:text-lg text-text-secondary leading-relaxed max-w-2xl mx-auto mb-6">
                {featured.excerpt}
              </p>

              <span className="font-display italic text-text-secondary text-sm md:text-base">
                By {featured.author}
              </span>
            </div>
          </motion.div>
        </Link>
      </Container>
    </section>
  );
}
