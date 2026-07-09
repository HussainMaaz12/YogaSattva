"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { TIMELINE, type TimelineEvent } from "@/constants/philosophy";

function TimelineContent({
  event,
  align = "left",
}: {
  event: TimelineEvent;
  align?: "left" | "right";
}) {
  return (
    <div className={align === "right" ? "text-left md:text-right" : "text-left"}>
      <span className="font-display text-4xl md:text-6xl text-accent-sage-dark/20 block mb-4">
        {event.year}
      </span>
      <h4 className="font-display text-xl md:text-2xl text-text-primary mb-4">{event.title}</h4>
      <p className={`font-body text-sm md:text-base text-text-secondary leading-relaxed max-w-sm ${align === "right" ? "ml-auto" : ""}`}>
        {event.description}
      </p>
    </div>
  );
}

export function TheTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Vertical line growth
  const scaleY = useTransform(scrollYProgress, [0.1, 0.9], [0, 1]);

  return (
    <Section ref={containerRef} className="bg-bg-secondary/30 py-24 md:py-40 relative">
      <Container size="md">
        <div className="text-center mb-20 md:mb-32">
           <h2 className="font-display text-3xl md:text-5xl tracking-tight text-text-primary font-light">
            The Journey
          </h2>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute top-0 bottom-0 left-[15px] md:left-1/2 w-px bg-border/40 -translate-x-1/2" />
          <motion.div 
            style={{ scaleY, transformOrigin: "top" }}
            className="absolute top-0 bottom-0 left-[15px] md:left-1/2 w-px bg-accent-sage-dark -translate-x-1/2" 
          />

          <div className="flex flex-col gap-24 md:gap-32">
            {TIMELINE.map((event, index) => {
              const isEven = index % 2 === 0;

              return (
                <div key={index} className="relative flex flex-col md:flex-row items-center w-full">
                  {/* Left */}
                  <div className={`hidden md:flex md:w-1/2 ${isEven ? "md:justify-end md:pr-16" : ""}`}>
                    {isEven && (
                      <TimelineContent event={event} align="right" />
                    )}
                  </div>

                  {/* Center Dot */}
                  <div className="absolute left-[15px] md:left-1/2 top-0 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 w-3 h-3 rounded-full bg-accent-sage-dark border-4 border-bg-secondary/30 box-content z-10" />

                  {/* Right */}
                  <div className={`w-full md:w-1/2 flex pl-12 md:pl-16 ${!isEven ? 'justify-start' : 'md:hidden'}`}>
                    <TimelineContent event={event} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
