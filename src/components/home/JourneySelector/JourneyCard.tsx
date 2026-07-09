"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Journey } from "@/constants/journeys";

interface JourneyCardProps {
  journey: Journey;
  isSelected: boolean;
  onClick: () => void;
  tabIndex?: number;
}

export function JourneyCard({ journey, isSelected, onClick, tabIndex }: JourneyCardProps) {
  return (
    <button
      role="tab"
      aria-selected={isSelected}
      aria-controls={`panel-${journey.id}`}
      id={`tab-${journey.id}`}
      onClick={onClick}
      tabIndex={tabIndex}
      className={cn(
        "relative group text-left px-5 py-4 lg:py-5 transition-all duration-500 ease-smooth focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent rounded-sm shrink-0 flex items-center justify-center md:justify-start min-w-[140px] md:min-w-0 md:w-full",
      )}
    >
      {/* Animated active background pill (Desktop + Mobile) */}
      {isSelected && (
        <motion.div
          layoutId="activeJourney"
          className="absolute inset-0 bg-white/50 border border-white/60 rounded-sm shadow-subtle z-0"
          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
        />
      )}

      {/* Text Content */}
      <span className="relative z-10 block text-center md:text-left w-full">
        <h3 className={cn(
          "font-display text-base md:text-lg lg:text-xl transition-all duration-500",
          isSelected 
            ? "text-text-primary opacity-100 font-medium" 
            : "text-text-primary opacity-40 group-hover:opacity-70"
        )}>
          {journey.title}
        </h3>
      </span>
    </button>
  );
}
