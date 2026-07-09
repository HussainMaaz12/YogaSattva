"use client";

import React from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

export function ClosingImage() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0.7, 1], ["0%", "20%"]);

  return (
    <section className="relative h-[60vh] md:h-[80vh] w-full overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 w-full h-[120%] -top-[10%]">
        <Image
          src="/images/unsplash-1506126613408-eca07ce68773.jpg"
          alt="YogaSattva Sanctuary"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/10 mix-blend-multiply" />
      </motion.div>
    </section>
  );
}
