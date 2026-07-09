"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Play, Smartphone, ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { FadeUp, StaggerContainer } from "@/lib/motion";
import { Button } from "@/components/ui/button";

export function DigitalLibrary() {
  return (
    <Section className="bg-bg-primary py-24 md:py-32 border-t border-border/30">
      <Container size="lg">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Left: Device Mockup / Image */}
          <motion.div 
            variants={FadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative aspect-[3/4] w-full max-w-md mx-auto overflow-hidden rounded-sm bg-bg-secondary">
              <Image
                src="/images/unsplash-1599901860904-17e6ed7083a0.jpg"
                alt="Digital Library on Mobile"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />
              
              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 text-white shadow-xl">
                  <Play className="w-6 h-6 ml-1 fill-white" />
                </div>
              </div>

              {/* UI Mockup Overlay */}
              <div className="absolute bottom-8 left-8 right-8">
                <span className="text-[10px] uppercase tracking-widest text-white/80 font-semibold mb-2 block">
                  Playing Now
                </span>
                <h4 className="font-display text-2xl text-white tracking-tight mb-1">
                  Morning Ritual Flow
                </h4>
                <p className="font-body text-xs text-white/60">
                  Elena Rossi · 20 Min
                </p>
                <div className="w-full h-1 bg-white/20 rounded-full mt-4 overflow-hidden">
                  <div className="w-1/3 h-full bg-accent-gold" />
                </div>
              </div>
            </div>

            {/* Decorative Element */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-border/40 rounded-full opacity-50" />
          </motion.div>

          {/* Right: Content */}
          <motion.div 
            variants={StaggerContainer(0.1, 0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="w-full lg:w-1/2 text-center lg:text-left"
          >
            <motion.span variants={FadeUp} className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-6 block">
              Digital Sanctuary
            </motion.span>
            
            <motion.h2 variants={FadeUp} className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight text-text-primary font-light mb-8 leading-[1.1]">
              Take the practice <br/>
              <span className="italic">anywhere.</span>
            </motion.h2>
            
            <motion.p variants={FadeUp} className="font-body text-base md:text-lg text-text-secondary leading-relaxed mb-10 max-w-lg mx-auto lg:mx-0">
              Your membership includes full access to our on-demand library. Stream 4K classes, download sessions for offline viewing, and follow curated programs directly from your phone, tablet, or TV.
            </motion.p>

            <motion.div variants={FadeUp} className="flex flex-col gap-4 mb-10 max-w-md mx-auto lg:mx-0">
              <div className="flex items-start gap-4">
                <Smartphone className="w-5 h-5 text-accent-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-body text-sm font-semibold text-text-primary mb-1">iOS & Android Apps</h4>
                  <p className="font-body text-xs text-text-secondary">Download classes to practice without WiFi.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Play className="w-5 h-5 text-accent-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-body text-sm font-semibold text-text-primary mb-1">New Classes Weekly</h4>
                  <p className="font-body text-xs text-text-secondary">Fresh content from all your favorite guides.</p>
                </div>
              </div>
            </motion.div>

            <motion.div variants={FadeUp}>
              <Button asChild variant="outline" className="group">
                <Link href="/programs">
                  Explore the Library
                  <ArrowRight className="w-4 h-4 ml-2 transition-all duration-slow ease-spring group-hover:translate-x-2" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
