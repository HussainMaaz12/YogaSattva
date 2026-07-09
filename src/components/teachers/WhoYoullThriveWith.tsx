import React from "react";
import { Container } from "@/components/ui/container";
import type { Instructor } from "@/constants/instructors";

interface WhoYoullThriveWithProps {
  instructor: Instructor;
}

export function WhoYoullThriveWith({ instructor }: WhoYoullThriveWithProps) {
  return (
    <section className="py-12 md:py-16 border-b border-border/30">
      <Container size="lg">
        <div className="flex flex-col sm:flex-row sm:items-center gap-6">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-text-secondary shrink-0">
            Perfect For
          </span>
          <div className="flex flex-wrap gap-2">
            {instructor.thriveWith.map((tag) => (
              <span
                key={tag}
                className="font-body text-xs font-semibold text-text-primary bg-bg-secondary px-4 py-2 rounded-sm border border-border/30"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
