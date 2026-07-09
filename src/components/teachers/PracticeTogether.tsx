import React from "react";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { ProgramCard } from "@/components/programs/ProgramCard";
import { PROGRAMS } from "@/constants/programs";
import type { Instructor } from "@/constants/instructors";

interface PracticeTogetherProps {
  instructor: Instructor;
}

export function PracticeTogether({ instructor }: PracticeTogetherProps) {
  const guidePrograms = PROGRAMS.filter((p) => p.instructorId === instructor.id);

  if (guidePrograms.length === 0) return null;

  return (
    <Section className="bg-bg-primary py-24 md:py-32 border-t border-border/30">
      <Container size="lg">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-6 block">
            Programs
          </span>
          <Heading level={2} className="mb-6 font-light tracking-tight">
            Practice Together
          </Heading>
          <Text variant="muted" className="text-sm md:text-base max-w-lg mx-auto leading-relaxed">
            Programs and series currently guided by {instructor.name.split(" ")[0]}.
          </Text>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {guidePrograms.map((program) => (
            <ProgramCard key={program.id} program={program} variant="compact" />
          ))}
        </div>
      </Container>
    </Section>
  );
}
