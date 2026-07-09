"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Calendar, Clock } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { RETREATS, type Retreat } from "@/constants/retreats";

function RetreatCard({ retreat }: { retreat: Retreat }) {
  return (
    <div className="relative min-h-[80vh] flex items-center mb-24 last:mb-0 group">
      {/* Background Image */}
      <div className="absolute inset-0 overflow-hidden rounded-sm">
        <motion.div
          initial={{ scale: 1.1 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative w-full h-full"
        >
          <Image
            src={retreat.heroImage}
            alt={retreat.title}
            fill
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40" />
      </div>

      <Container size="lg" className="relative z-10 w-full">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
          
          {/* Main Info */}
          <div className="max-w-2xl text-white">
            <div className="flex items-center gap-4 mb-8">
              <span className={`text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold px-3 py-1.5 rounded-sm ${
                retreat.status === 'Open' ? 'bg-accent-sage-dark/90' : 'bg-white/20 backdrop-blur-md'
              }`}>
                {retreat.status}
              </span>
            </div>
            
            <h2 className="font-display text-5xl md:text-7xl tracking-tight mb-6 group-hover:text-accent-gold transition-colors duration-500">
              {retreat.title}
            </h2>
            
            <p className="font-body text-base md:text-lg text-white/80 leading-relaxed max-w-lg mb-10">
              {retreat.shortDescription}
            </p>

            <Link 
              href={`/book?type=retreat&retreat=${retreat.id}`}
              className="inline-flex items-center gap-2 text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-white group/btn border border-white/30 px-6 py-4 rounded-sm hover:bg-white hover:text-black transition-colors"
            >
              Explore Journey
              <ArrowRight className="w-4 h-4 transition-transform duration-500 group-hover/btn:translate-x-1" />
            </Link>
          </div>

          {/* Meta Data Sidebar */}
          <div className="lg:w-72 bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-sm">
            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-accent-gold shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] uppercase tracking-widest text-white/60 font-semibold mb-1">Destination</span>
                  <span className="font-body text-sm font-semibold text-white">{retreat.destination}</span>
                </div>
              </div>
              
              <div className="w-full h-px bg-white/10" />
              
              <div className="flex items-start gap-4">
                <Calendar className="w-5 h-5 text-accent-gold shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] uppercase tracking-widest text-white/60 font-semibold mb-1">Dates</span>
                  <span className="font-body text-sm font-semibold text-white">{retreat.dates}</span>
                </div>
              </div>
              
              <div className="w-full h-px bg-white/10" />
              
              <div className="flex items-start gap-4">
                <Clock className="w-5 h-5 text-accent-gold shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] uppercase tracking-widest text-white/60 font-semibold mb-1">Duration</span>
                  <span className="font-body text-sm font-semibold text-white">{retreat.duration}</span>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </Container>
    </div>
  );
}

export function FeaturedRetreats() {
  return (
    <Section className="bg-bg-primary py-24 md:py-32">
      <Container size="xl" className="px-4 md:px-8">
        {RETREATS.map((retreat) => (
          <RetreatCard key={retreat.id} retreat={retreat} />
        ))}
      </Container>
    </Section>
  );
}
