"use client";

import React from "react";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { FadeUp, StaggerContainer } from "@/lib/motion";
import { RETREATS } from "@/constants/retreats";

export function DailySchedule() {
  const schedule = RETREATS[0].schedule; // Using Bali schedule as example

  return (
    <Section className="bg-bg-primary py-24 md:py-32">
      <Container size="md">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-6 block">
            Rhythm
          </span>
          <Heading level={2} className="font-light tracking-tight text-text-primary">
            A Day in the Life
          </Heading>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute top-0 bottom-0 left-[23px] md:left-1/2 w-px bg-accent-gold/30 -translate-x-1/2 hidden md:block" />
          
          <motion.div
            variants={StaggerContainer(0.1, 0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="flex flex-col gap-12 md:gap-0"
          >
            {schedule.map((item, index) => {
              const isEven = index % 2 === 0;
              
              return (
                <motion.div 
                  key={index} 
                  variants={FadeUp}
                  className="relative flex flex-col md:flex-row items-start md:items-center w-full"
                >
                  {/* Left content (or empty space on mobile) */}
                  <div className={`w-full md:w-1/2 flex ${isEven ? 'md:justify-end md:pr-12' : 'md:hidden'}`}>
                    {isEven && (
                      <div className="text-left md:text-right w-full md:w-auto">
                        <span className="font-display text-3xl text-accent-gold/50 block mb-2">{item.time}</span>
                        <h4 className="font-display text-xl text-text-primary mb-2">{item.title}</h4>
                        <p className="font-body text-sm text-text-secondary leading-relaxed max-w-xs ml-auto">{item.description}</p>
                      </div>
                    )}
                  </div>

                  {/* Center Dot */}
                  <div className="absolute left-0 md:left-1/2 top-2 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 w-3 h-3 rounded-full bg-accent-gold hidden md:block" />

                  {/* Right content (or empty space on mobile) */}
                  <div className={`w-full md:w-1/2 flex ${!isEven ? 'md:justify-start md:pl-12' : 'md:hidden'}`}>
                    {!isEven && (
                      <div className="text-left w-full md:w-auto">
                        <span className="font-display text-3xl text-accent-gold/50 block mb-2">{item.time}</span>
                        <h4 className="font-display text-xl text-text-primary mb-2">{item.title}</h4>
                        <p className="font-body text-sm text-text-secondary leading-relaxed max-w-xs">{item.description}</p>
                      </div>
                    )}
                  </div>

                  {/* Mobile Layout (Visible only on small screens) */}
                  <div className="md:hidden flex gap-6 w-full relative">
                     <div className="absolute top-2 bottom-[-48px] left-[5px] w-px bg-accent-gold/30" />
                     <div className="w-3 h-3 rounded-full bg-accent-gold shrink-0 mt-2 relative z-10" />
                     <div>
                        <span className="font-display text-2xl text-accent-gold/80 block mb-1">{item.time}</span>
                        <h4 className="font-display text-lg text-text-primary mb-2">{item.title}</h4>
                        <p className="font-body text-sm text-text-secondary leading-relaxed">{item.description}</p>
                     </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
