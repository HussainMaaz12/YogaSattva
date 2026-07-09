"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { FadeUp, StaggerContainer } from "@/lib/motion";
import { ARTICLES, type Article } from "@/constants/journal";

function ArticleCard({ article, index }: { article: Article; index: number }) {
  // Create an asymmetrical layout by varying image aspect ratios
  const isPortrait = index % 3 === 0;

  return (
    <motion.div variants={FadeUp} className="group">
      <Link href={`/journal/${article.id}`} className="block h-full">
        <div 
          className={`relative w-full overflow-hidden rounded-sm mb-6 ${
            isPortrait ? "aspect-[3/4]" : "aspect-[4/3]"
          }`}
        >
          <Image
            src={article.image}
            alt={article.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-[2000ms] group-hover:scale-105"
          />
        </div>
        
        <div>
          <div className="flex items-center gap-3 text-[9px] uppercase tracking-[0.2em] font-semibold text-text-secondary mb-3">
            <span>{article.category}</span>
            <span className="w-1 h-1 rounded-full bg-accent-gold" />
            <span>{article.readTime}</span>
          </div>

          <h3 className="font-display text-2xl md:text-3xl tracking-tight text-text-primary mb-3 group-hover:text-accent-sage-dark transition-colors duration-300">
            {article.title}
          </h3>

          <p className="font-body text-sm text-text-secondary leading-relaxed line-clamp-3 mb-4">
            {article.excerpt}
          </p>

          <span className="font-display italic text-text-secondary text-sm">
            By {article.author}
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export function LatestStories() {
  const latest = ARTICLES.filter((a) => !a.isFeatured);

  return (
    <Section className="bg-[#FDFBF7] py-24 md:py-32">
      <Container size="lg">
        <div className="mb-16">
           <h2 className="font-display text-3xl md:text-4xl tracking-tight text-text-primary font-light">
            Latest Stories
          </h2>
        </div>

        <motion.div
          variants={StaggerContainer(0.1, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-y-16 gap-x-12"
        >
          {latest.map((article, index) => (
            <ArticleCard key={article.id} article={article} index={index} />
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}
