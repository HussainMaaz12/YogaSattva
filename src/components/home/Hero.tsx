"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { FadeIn, FadeUp, TRANSITIONS } from "@/lib/motion";

export function Hero() {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  // If reduced motion is preferred, bypass staggered delays
  const reducedMotionProps = shouldReduceMotion ? {
    initial: "visible",
    animate: "visible",
    transition: { duration: 0 }
  } : {};

  return (
    <Section spacing="none" className="relative w-full min-h-[100svh] flex items-center justify-center overflow-hidden bg-bg-dark text-white">
      
      {/* Background Media */}
      <div className="absolute inset-0 z-0 bg-bg-dark">
        {/* Optimized Fallback Image */}
        <div 
          className={`absolute inset-0 transition-opacity duration-[2000ms] ease-out ${isVideoLoaded && !shouldReduceMotion ? "opacity-0" : "opacity-100"}`}
          aria-hidden="true"
        >
          <Image
            src="/images/unsplash-1545205597-3d9d02c29597.jpg"
            alt="Sunrise at YogaSattva studio"
            fill
            preload
            quality={85}
            className="object-cover"
            sizes="100vw"
          />
        </div>
        
        {/* Video Background (Skipped for users preferring reduced motion) */}
        {!shouldReduceMotion && (
          <video
            autoPlay
            muted
            loop
            playsInline
            onCanPlay={() => setIsVideoLoaded(true)}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[2000ms] ease-in ${isVideoLoaded ? "opacity-100" : "opacity-0"}`}
            aria-hidden="true"
            preload="auto"
          >
            <source src="/videos/hero-bg.mp4" type="video/mp4" />
            {/* Additional WebM source would go here in production */}
          </video>
        )}

        {/* Gradient Overlay for sophisticated contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/60 via-bg-dark/20 to-transparent z-[5]" />
      </div>

      <Container size="md" className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white pt-24 md:pt-32 pb-16">
        
        {/* Eyebrow */}
        <motion.div
          variants={FadeUp}
          initial="hidden"
          animate="visible"
          transition={shouldReduceMotion ? { duration: 0 } : { ...TRANSITIONS.smooth, delay: 0.2 }}
          {...reducedMotionProps}
          className="mb-6 lg:mb-8"
        >
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-white/80">
            Welcome to YogaSattva
          </span>
        </motion.div>

        {/* Main Heading - Editorial Serif */}
        <motion.h1 
          variants={FadeUp}
          initial="hidden"
          animate="visible"
          transition={shouldReduceMotion ? { duration: 0 } : { ...TRANSITIONS.cinematic, delay: 0.4 }}
          {...reducedMotionProps}
          className="text-5xl sm:text-6xl md:text-8xl lg:text-[120px] leading-[0.9] tracking-tighter font-display mb-8 lg:mb-12"
        >
          The Art of <br />
          <span className="italic font-light">Ma.</span>
        </motion.h1>

        {/* Description */}
        <motion.p 
          variants={FadeUp}
          initial="hidden"
          animate="visible"
          transition={shouldReduceMotion ? { duration: 0 } : { ...TRANSITIONS.smooth, delay: 0.6 }}
          {...reducedMotionProps}
          className="text-sm md:text-base text-white/80 max-w-lg mb-12 font-body leading-relaxed"
        >
          Discover tranquility through mindful movement. A sanctuary for your mind, body, and spirit to realign and flourish.
        </motion.p>

        <motion.div 
          variants={FadeUp}
          initial="hidden"
          animate="visible"
          transition={shouldReduceMotion ? { duration: 0 } : { ...TRANSITIONS.cinematic, delay: 0.8 }}
          {...reducedMotionProps}
          className="flex flex-col items-center justify-center gap-6 w-full sm:w-auto mx-auto"
        >
          {/* Primary CTA */}
          <Button 
            asChild
            size="lg"
            className="w-full sm:w-auto bg-white text-bg-dark hover:bg-white/90 border-none px-6 sm:px-10 py-4 h-auto min-h-[56px] whitespace-normal text-center leading-relaxed"
          >
            <Link href="/journeys">
              What would you like to focus on today?
            </Link>
          </Button>
        </motion.div>
      </Container>

      {/* Scroll indicator */}
      {!shouldReduceMotion && (
        <motion.div 
          variants={FadeIn}
          initial="hidden"
          animate="visible"
          transition={{ ...TRANSITIONS.smooth, delay: 1.5 }}
          className="absolute bottom-8 lg:bottom-12 left-1/2 -translate-x-1/2 z-10"
        >
          <Link href="/journeys" className="flex flex-col items-center gap-3 text-white/50 cursor-pointer hover:text-white transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-full p-2">
            <span className="text-[10px] uppercase tracking-widest font-semibold">Scroll</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronDown className="w-5 h-5" />
            </motion.div>
          </Link>
        </motion.div>
      )}

    </Section>
  );
}
