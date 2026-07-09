"use client";

import React, { useState, useRef, useEffect } from "react";
import { useReducedMotion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { JourneyCard } from "./JourneyCard";
import { RecommendationCard } from "./RecommendationCard";
import { JOURNEYS } from "@/constants/journeys";

export function JourneySelector() {
  const [selectedId, setSelectedId] = useState(JOURNEYS[0].id);
  const [hasInteracted, setHasInteracted] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const tabsContainerRef = useRef<HTMLDivElement>(null);

  const selectedJourney = JOURNEYS.find((j) => j.id === selectedId) || JOURNEYS[0];
  const selectedIndex = JOURNEYS.findIndex((journey) => journey.id === selectedId);

  // Auto-scroll the active tab into view on mobile, but only after user interaction
  useEffect(() => {
    if (!tabsContainerRef.current || !hasInteracted) return;
    const activeTab = tabsContainerRef.current.querySelector('[aria-selected="true"]');
    if (activeTab) {
      activeTab.scrollIntoView({
        behavior: shouldReduceMotion ? "auto" : "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [selectedId, hasInteracted, shouldReduceMotion]);

  const selectJourney = (id: string, shouldFocus = false) => {
    setSelectedId(id);
    setHasInteracted(true);

    if (shouldFocus) {
      requestAnimationFrame(() => {
        document.getElementById(`tab-${id}`)?.focus();
      });
    }
  };

  const handleTabsKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const lastIndex = JOURNEYS.length - 1;
    let nextIndex = selectedIndex;

    switch (event.key) {
      case "ArrowDown":
      case "ArrowRight":
        nextIndex = selectedIndex === lastIndex ? 0 : selectedIndex + 1;
        break;
      case "ArrowUp":
      case "ArrowLeft":
        nextIndex = selectedIndex <= 0 ? lastIndex : selectedIndex - 1;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = lastIndex;
        break;
      default:
        return;
    }

    event.preventDefault();
    selectJourney(JOURNEYS[nextIndex].id, true);
  };

  return (
    <Section id="journeys" className="bg-bg-secondary/30 relative overflow-hidden py-24 md:py-32">
      <Container size="lg">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-6 block">
            Discover Your Path
          </span>
          <Heading level={2} className="mb-8 font-light text-4xl md:text-5xl lg:text-6xl tracking-tight">
            Where are you in your practice?
          </Heading>
          <Text variant="muted" className="text-sm md:text-base max-w-lg mx-auto leading-relaxed">
            Whether you are stepping onto the mat for the first time or looking to deepen an advanced practice, 
            we have curated a journey specifically for you.
          </Text>
        </div>

        {/* 
          Interactive Layout:
          Mobile: Vertical stack. Scrollable horizontal tabs on top, RecommendationCard below.
          Desktop: 12-column grid. Tabs on left (4 cols), RecommendationCard on right (8 cols).
        */}
        <div className="flex flex-col lg:grid lg:grid-cols-12 gap-8 lg:gap-12 min-h-0 lg:min-h-[700px]">
          
          {/* Left Column: Journey Selection List */}
          <div 
            ref={tabsContainerRef}
            className="lg:col-span-4 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible snap-x snap-mandatory scrollbar-hide pb-4 lg:pb-0 -mx-6 px-6 lg:mx-0 lg:px-0"
            role="tablist" 
            aria-orientation="vertical"
            aria-label="Yoga Journeys"
            onKeyDown={handleTabsKeyDown}
          >
            {JOURNEYS.map((journey) => (
              <div key={journey.id} className="snap-start snap-always shrink-0">
                <JourneyCard
                  journey={journey}
                  isSelected={selectedId === journey.id}
                  onClick={() => selectJourney(journey.id)}
                  tabIndex={selectedId === journey.id ? 0 : -1}
                />
              </div>
            ))}
          </div>

          {/* Right Column: Dynamic Premium Recommendation Card */}
          <div 
            className="lg:col-span-8 h-auto"
            role="tabpanel"
            id={`panel-${selectedId}`}
            aria-labelledby={`tab-${selectedId}`}
          >
            <RecommendationCard journey={selectedJourney} />
          </div>

        </div>
      </Container>
    </Section>
  );
}
