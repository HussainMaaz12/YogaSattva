"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { MediaPreview } from "./MediaPreview";
import { JourneyDetails } from "./JourneyDetails";
import { TRANSITIONS } from "@/lib/motion";
import type { Journey } from "@/constants/journeys";

interface RecommendationCardProps {
  journey: Journey;
}

export function RecommendationCard({ journey }: RecommendationCardProps) {
  return (
    <Card className="relative w-full h-full overflow-hidden border border-border/30 rounded-sm bg-white shadow-subtle flex flex-col">
      <AnimatePresence mode="wait">
        <motion.div
          key={journey.id}
          initial={{ opacity: 0, scale: 0.98, filter: "blur(8px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)", transition: TRANSITIONS.cinematic }}
          exit={{ opacity: 0, scale: 0.98, filter: "blur(8px)", transition: { duration: 0.3, ease: "easeOut" } }}
          className="flex flex-col h-full"
        >
          {/* Top Half: Media */}
          <div className="shrink-0">
            <MediaPreview journey={journey} />
          </div>

          {/* Bottom Half: Details */}
          <div className="flex-1 flex flex-col">
            <JourneyDetails journey={journey} />
          </div>
        </motion.div>
      </AnimatePresence>
    </Card>
  );
}
