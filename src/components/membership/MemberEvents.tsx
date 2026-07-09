"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, MapPin, Clock, Calendar } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { UPCOMING_EVENTS } from "@/constants/events";

export function MemberEvents() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

  return (
    <Section ref={containerRef} className="bg-bg-secondary/30 py-24 md:py-32 overflow-hidden">
      <Container size="lg" className="mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-6 block">
              Gatherings
            </span>
            <Heading level={2} className="font-light tracking-tight text-text-primary">
              Upcoming Events
            </Heading>
          </div>
          <p className="font-body text-sm text-text-secondary max-w-sm leading-relaxed">
            Exclusive workshops, sound baths, and immersions. Priority access given to All-Access members.
          </p>
        </div>
      </Container>

      {/* Horizontal Scroll Track */}
      <div className="relative w-full pl-4 md:pl-[max(1.5rem,calc((100vw-64rem)/2))] lg:pl-[max(2rem,calc((100vw-80rem)/2))]">
        <motion.div style={{ x }} className="flex gap-6 md:gap-8 pr-8 w-max pb-8">
          {UPCOMING_EVENTS.map((event) => (
            <div key={event.id} className="w-[85vw] sm:w-[320px] md:w-[400px] shrink-0 group">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm mb-6">
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  sizes="(max-width: 768px) 85vw, 400px"
                  className="object-cover transition-transform duration-[2000ms] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                {event.isMemberExclusive && (
                  <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-[9px] uppercase tracking-[0.15em] font-semibold px-3 py-1.5 rounded-sm">
                    Member Exclusive
                  </span>
                )}
              </div>

              <div className="flex flex-col h-full">
                <h3 className="font-display text-xl md:text-2xl tracking-tight text-text-primary mb-4 group-hover:text-accent-sage-dark transition-colors duration-300">
                  {event.title}
                </h3>

                <div className="flex flex-col gap-2 text-[10px] uppercase tracking-wider font-semibold text-text-secondary mb-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-accent-gold" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-accent-gold" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-accent-gold" />
                    <span>{event.location}</span>
                  </div>
                </div>

                <p className="font-body text-sm text-text-secondary leading-relaxed mb-6 line-clamp-2">
                  {event.description}
                </p>

                <Link
                  href={`/book?type=membership&event=${event.id}`}
                  className="flex items-center gap-2 text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-text-primary group/btn mt-auto self-start focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent rounded-sm"
                >
                  Reserve Space
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-500 group-hover/btn:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
