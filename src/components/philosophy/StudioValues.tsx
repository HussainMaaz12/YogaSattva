"use client";

import React from "react";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { FadeUp, StaggerContainer } from "@/lib/motion";
import { VALUES } from "@/constants/philosophy";

export function StudioValues() {
  return (
    <Section className="bg-bg-dark text-white py-24 md:py-32">
      <Container size="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8">
          
          {/* Header */}
          <div className="lg:col-span-4">
            <motion.div
              variants={FadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-gold mb-6 block">
                The Ethos
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-light tracking-tight leading-tight">
                What we hold true.
              </h2>
            </motion.div>
          </div>

          {/* Values List */}
          <div className="lg:col-span-7 lg:col-start-6">
            <motion.div
              variants={StaggerContainer(0.1, 0.1)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="flex flex-col gap-12 md:gap-16"
            >
              {VALUES.map((value, index) => (
                <motion.div key={index} variants={FadeUp} className="group">
                  <div className="flex gap-6 md:gap-8">
                    <span className="font-display text-2xl md:text-3xl text-white/20 group-hover:text-accent-gold transition-colors duration-500 shrink-0">
                      {(index + 1).toString().padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl md:text-3xl tracking-tight text-white mb-4">
                        {value.title}
                      </h3>
                      <p className="font-body text-base text-white/60 leading-relaxed max-w-lg">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
          
        </div>
      </Container>
    </Section>
  );
}
