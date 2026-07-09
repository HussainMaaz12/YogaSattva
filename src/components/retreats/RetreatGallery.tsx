"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Section } from "@/components/ui/section";
import { RETREATS } from "@/constants/retreats";

export function RetreatGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);
  
  // Combine all galleries for a massive visual strip
  const images = [...RETREATS[0].gallery, ...RETREATS[1].gallery];

  return (
    <Section ref={containerRef} className="bg-bg-dark py-24 md:py-32 overflow-hidden">
      <div className="relative w-full pl-4 md:pl-[max(1.5rem,calc((100vw-64rem)/2))] lg:pl-[max(2rem,calc((100vw-80rem)/2))]">
        <motion.div style={{ x }} className="flex gap-4 md:gap-8 pr-8 w-max">
          {images.map((src, idx) => (
            <div key={idx} className="relative w-[70vw] md:w-[600px] aspect-[4/3] overflow-hidden rounded-sm shrink-0">
              <Image
                src={src}
                alt={`Retreat Moment ${idx + 1}`}
                fill
                sizes="(max-width: 768px) 70vw, 600px"
                className="object-cover"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
