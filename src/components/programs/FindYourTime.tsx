"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Sunset, Moon, Calendar } from "lucide-react";
import Link from "next/link";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { PROGRAMS } from "@/constants/programs";
import { INSTRUCTORS } from "@/constants/instructors";
import type { TimeSlot } from "@/constants/programs";

const TIME_FILTERS: { id: TimeSlot; label: string; icon: React.ReactNode; description: string }[] = [
  { id: "Morning", label: "Morning", icon: <Sun className="w-5 h-5" />, description: "6:00 – 11:00 AM" },
  { id: "Afternoon", label: "Afternoon", icon: <Sunset className="w-5 h-5" />, description: "12:00 – 5:00 PM" },
  { id: "Evening", label: "Evening", icon: <Moon className="w-5 h-5" />, description: "5:30 – 9:00 PM" },
  { id: "Weekend", label: "Weekend", icon: <Calendar className="w-5 h-5" />, description: "Sat & Sun" },
];

export function FindYourTime() {
  const [selectedTime, setSelectedTime] = useState<TimeSlot>("Morning");

  const filteredPrograms = useMemo(
    () => PROGRAMS.filter((p) => p.timeSlots.includes(selectedTime)),
    [selectedTime]
  );

  return (
    <Section id="schedule" className="bg-bg-primary py-24 md:py-32">
      <Container size="lg">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-6 block">
            Schedule
          </span>
          <Heading level={2} className="mb-6 font-light tracking-tight">
            Find your perfect time
          </Heading>
          <Text variant="muted" className="text-sm md:text-base max-w-lg mx-auto leading-relaxed">
            Your practice should fit your life — not the other way around.
            Choose when works best for you.
          </Text>
        </div>

        {/* Time Filter Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-16 max-w-3xl mx-auto">
          {TIME_FILTERS.map((filter) => {
            const isActive = selectedTime === filter.id;
            return (
              <button
                key={filter.id}
                onClick={() => setSelectedTime(filter.id)}
                className={`relative flex flex-col items-center gap-2.5 py-6 px-4 rounded-sm border transition-all duration-500 ease-smooth focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent ${
                  isActive
                    ? "bg-white border-border text-text-primary"
                    : "bg-transparent border-border/30 text-text-secondary hover:border-border/60 hover:bg-white/50"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTime"
                    className="absolute inset-0 bg-white border border-border rounded-sm shadow-subtle"
                    transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                    style={{ zIndex: 0 }}
                  />
                )}
                <span className="relative z-10 flex flex-col items-center gap-2">
                  <span className={`transition-colors duration-300 ${isActive ? "text-accent-gold" : ""}`}>
                    {filter.icon}
                  </span>
                  <span className="font-body text-xs font-semibold uppercase tracking-wider">{filter.label}</span>
                  <span className="font-body text-[10px] text-text-secondary">{filter.description}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Results */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedTime}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
          >
            {filteredPrograms.length > 0 ? (
              <div className="flex flex-col gap-4">
                {filteredPrograms.map((program) => {
                  const instructor = INSTRUCTORS.find((i) => i.id === program.instructorId);
                  return (
                    <div
                      key={program.id}
                      className="flex items-center gap-6 md:gap-10 py-6 px-6 md:px-8 bg-white border border-border/30 rounded-sm hover:border-border/60 transition-colors duration-300 group"
                    >
                      {/* Time */}
                      <div className="hidden sm:block shrink-0 w-28">
                        <span className="font-body text-xs text-text-secondary">
                          {program.schedule.split("·").pop()?.trim()}
                        </span>
                      </div>

                      {/* Divider */}
                      <div className="hidden sm:block w-px h-10 bg-border/50" />

                      {/* Program Info */}
                      <div className="flex-1 min-w-0">
                        <h4 className="font-display text-lg md:text-xl tracking-tight text-text-primary mb-1 truncate">
                          {program.title}
                        </h4>
                        <div className="flex items-center gap-3 text-[10px] uppercase tracking-wider font-semibold text-text-secondary">
                          <span>{program.yogaStyle}</span>
                          <span className="w-1 h-1 rounded-full bg-border" />
                          <span>{program.level}</span>
                          <span className="w-1 h-1 rounded-full bg-border" />
                          <span>{program.intensity}</span>
                        </div>
                      </div>

                      {/* Schedule */}
                      <div className="hidden md:block shrink-0 text-right">
                        <span className="font-body text-[10px] text-text-secondary block">
                          {program.schedule.split("·")[0]?.trim()}
                        </span>
                      </div>

                      {/* Instructor */}
                      {instructor && (
                        <Link href={`/teachers/${instructor.id}`} className="hidden lg:flex items-center gap-3 shrink-0 group/teacher hover:opacity-80 transition-opacity">
                          <span className="font-body text-xs text-text-secondary group-hover/teacher:text-accent-sage-dark transition-colors">{instructor.name}</span>
                        </Link>
                      )}

                      <Link
                        href={`/book?program=${program.id}`}
                        className="shrink-0 text-[10px] uppercase tracking-[0.2em] font-semibold text-text-primary border border-border/60 px-4 py-2 rounded-sm hover:border-text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                      >
                        Book
                      </Link>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-16">
                <Text variant="muted">No classes currently scheduled for this time slot.</Text>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </Container>
    </Section>
  );
}
