import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, Activity, CheckCircle2 } from "lucide-react";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { Button } from "@/components/ui/button";
import type { Journey } from "@/constants/journeys";

interface JourneyDetailsProps {
  journey: Journey;
}

export function JourneyDetails({ journey }: JourneyDetailsProps) {
  return (
    <div className="p-8 md:p-12 flex flex-col h-full bg-white">
      
      {/* Top Section: Title & Teacher */}
      <div className="mb-10">
        <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-4 block">
          Featured Program
        </span>
        <Heading level={3} className="text-3xl md:text-4xl lg:text-5xl font-display tracking-tight mb-8">
          {journey.featuredProgram}
        </Heading>
        
        <div className="flex items-center gap-4 border-b border-border/50 pb-6">
          {journey.teacherId ? (
            <Link href={`/teachers/${journey.teacherId}`} className="flex items-center gap-4 group/teacher hover:opacity-80 transition-opacity">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border border-border/50">
                <Image
                  src={journey.teacherImage}
                  alt={journey.featuredTeacher}
                  fill
                  className="object-cover"
                  sizes="48px"
                />
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-widest text-text-secondary font-semibold mb-1">
                  Guided By
                </span>
                <span className="font-body text-sm font-semibold text-text-primary group-hover/teacher:text-accent-sage-dark transition-colors">
                  {journey.featuredTeacher}
                </span>
              </div>
            </Link>
          ) : (
            <>
              <div className="relative w-12 h-12 rounded-full overflow-hidden border border-border/50">
                <Image
                  src={journey.teacherImage}
                  alt={journey.featuredTeacher}
                  fill
                  className="object-cover"
                  sizes="48px"
                />
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-widest text-text-secondary font-semibold mb-1">
                  Guided By
                </span>
                <span className="font-body text-sm font-semibold text-text-primary">
                  {journey.featuredTeacher}
                </span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Middle Section: Description & Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        <div>
          <Text className="text-text-secondary leading-relaxed text-sm">
            {journey.fullDescription}
          </Text>
        </div>
        
        <div>
          <span className="block text-[10px] uppercase tracking-widest text-text-primary font-semibold mb-4">
            Program Highlights
          </span>
          <ul className="flex flex-col gap-3">
            {journey.highlights.map((highlight, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-accent-sage-dark shrink-0 mt-[2px]" />
                <span className="font-body text-xs text-text-secondary leading-normal">
                  {highlight}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Section: Meta & CTA */}
      <div className="mt-auto pt-8 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        
        {/* Meta Info */}
        <div className="flex items-center gap-8">
          <div className="flex flex-col gap-1">
            <span className="text-[9px] uppercase tracking-[0.2em] text-text-secondary font-semibold">Duration</span>
            <div className="flex items-center gap-2 text-text-primary">
              <Clock className="w-4 h-4 text-accent-gold" />
              <span className="font-body text-xs font-semibold">{journey.duration}</span>
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[9px] uppercase tracking-[0.2em] text-text-secondary font-semibold">Intensity</span>
            <div className="flex items-center gap-2 text-text-primary">
              <Activity className="w-4 h-4 text-accent-gold" />
              <span className="font-body text-xs font-semibold">{journey.intensity}</span>
            </div>
          </div>
        </div>

        {/* CTA */}
        <Button asChild className="w-full sm:w-auto bg-text-primary text-white hover:bg-text-secondary group">
          <Link href={journey.ctaLink}>
            {journey.ctaText}
            <ArrowRight className="w-4 h-4 ml-2 transition-all duration-slow ease-spring group-hover:translate-x-2" />
          </Link>
        </Button>
        
      </div>
    </div>
  );
}
