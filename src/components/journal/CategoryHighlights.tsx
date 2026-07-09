"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { FadeUp, StaggerContainer } from "@/lib/motion";

const HIGHLIGHTS = [
  {
    category: "Nutrition",
    title: "Food as Medicine",
    description: "Ayurvedic recipes, seasonal eating guides, and the philosophy of nourishment.",
    image: "/images/unsplash-1490645935967-10de6ba17061.jpg",
    link: "/journal"
  },
  {
    category: "Meditation",
    title: "The Inner Landscape",
    description: "Techniques for stillness, breathwork exploration, and managing modern anxiety.",
    image: "/images/unsplash-1528319725582-ddc096101511.jpg",
    link: "/journeys?intent=mind-meditation"
  },
  {
    category: "Community",
    title: "Stories from the Mat",
    description: "Interviews with our guides, member spotlights, and reflections on shared practice.",
    image: "/images/unsplash-1544005313-94ddf0286df2.jpg",
    link: "/membership"
  }
];

export function CategoryHighlights() {
  return (
    <Section className="bg-[#FDFBF7] py-24 md:py-32 border-t border-border/30">
      <Container size="lg">
        <div className="mb-16 md:mb-24 text-center">
           <h2 className="font-display text-3xl md:text-4xl tracking-tight text-text-primary font-light">
            Explore by Category
          </h2>
        </div>

        <motion.div
          variants={StaggerContainer(0.1, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {HIGHLIGHTS.map((item, index) => (
            <motion.div key={index} variants={FadeUp} className="group cursor-pointer">
              <Link href={item.link} className="block">
                <div className="relative aspect-square w-full overflow-hidden rounded-full mb-8 max-w-[280px] mx-auto border border-border/30">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-[2000ms] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
                </div>
                
                <div className="text-center">
                  <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-3 block">
                    {item.category}
                  </span>
                  <h3 className="font-display text-2xl tracking-tight text-text-primary mb-3">
                    {item.title}
                  </h3>
                  <p className="font-body text-sm text-text-secondary leading-relaxed mb-6 max-w-xs mx-auto">
                    {item.description}
                  </p>
                  
                  <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest font-semibold text-text-primary group-hover:text-accent-sage-dark transition-colors">
                    Explore
                    <ArrowRight className="w-3.5 h-3.5 transition-all duration-slow ease-spring group-hover:translate-x-2" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}
