"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PROGRAMS, GOALS, type WellnessGoal } from "@/constants/programs";
import { INSTRUCTORS } from "@/constants/instructors";
import { cn } from "@/lib/utils";

const INTENT_TO_GOAL: Record<string, WellnessGoal> = {
  beginner: "Begin Yoga",
  "weight-loss": "Lose Weight",
  "mind-meditation": "Reduce Stress",
  "healing-recovery": "Heal & Recover",
  "strength-flexibility": "Build Strength",
  "womens-wellness": "Reduce Stress",
  "retreat-immersion": "Deepen Practice",
  advanced: "Deepen Practice",
};

const BENEFITS = [
  "A clear starting point instead of a wall of class names",
  "Programs matched to your energy, time, and goal",
  "A guide recommendation that can become a real booking",
];

export function JourneyPlanner({ initialIntent }: { initialIntent?: string }) {
  const [selectedGoal, setSelectedGoal] = useState<WellnessGoal>(
    INTENT_TO_GOAL[initialIntent ?? ""] ?? "Reduce Stress"
  );

  const recommendedPrograms = useMemo(
    () => PROGRAMS.filter((program) => program.goals.includes(selectedGoal)),
    [selectedGoal]
  );
  const primaryProgram = recommendedPrograms[0] ?? PROGRAMS[0];
  const recommendedGuides = useMemo(() => {
    const guideIds = new Set(recommendedPrograms.map((program) => program.instructorId));
    return INSTRUCTORS.filter((guide) => guideIds.has(guide.id)).slice(0, 3);
  }, [recommendedPrograms]);

  return (
    <>
      <section className="bg-bg-primary py-20 md:py-28">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-16 items-start">
            <div className="lg:sticky lg:top-32">
              <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-6 block">
                Goal Selection
              </span>
              <h2 className="font-display text-3xl md:text-5xl tracking-tight font-light text-text-primary mb-6">
                Tell us what your body is asking for.
              </h2>
              <p className="font-body text-sm md:text-base text-text-secondary leading-relaxed mb-10 max-w-md">
                Choose an intention and YogaSattva will connect the right program, guide, and next step.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {GOALS.map((goal) => {
                  const isActive = selectedGoal === goal.id;

                  return (
                    <button
                      key={goal.id}
                      type="button"
                      onClick={() => setSelectedGoal(goal.id)}
                      className={cn(
                        "rounded-sm border p-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent",
                        isActive
                          ? "bg-text-primary text-white border-text-primary"
                          : "bg-white border-border/40 text-text-primary hover:border-text-primary"
                      )}
                      aria-pressed={isActive}
                    >
                      <span className="font-body text-sm font-semibold block mb-1">
                        {goal.headline}
                      </span>
                      <span className={cn("font-body text-xs", isActive ? "text-white/60" : "text-text-secondary")}>
                        {goal.subheadline}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-white border border-border/40 rounded-sm overflow-hidden shadow-subtle">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={primaryProgram.image}
                  alt={primaryProgram.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute left-6 bottom-6 text-white">
                  <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-white/70 block mb-2">
                    Recommended First Step
                  </span>
                  <h3 className="font-display text-3xl md:text-4xl tracking-tight">
                    {primaryProgram.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 md:p-8">
                <p className="font-body text-sm text-text-secondary leading-relaxed mb-6">
                  {primaryProgram.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                  <Meta icon={<Clock className="w-4 h-4" />} label="Duration" value={primaryProgram.duration} />
                  <Meta icon={<Sparkles className="w-4 h-4" />} label="Intensity" value={primaryProgram.intensity} />
                  <Meta label="Level" value={primaryProgram.level} />
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button asChild className="bg-text-primary text-white hover:bg-text-secondary">
                    <Link href={`/book?program=${primaryProgram.id}&goal=${encodeURIComponent(selectedGoal)}`}>
                      Book This Path
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link href="/programs">Compare Programs</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-bg-secondary/40 py-20 md:py-28">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
            <div>
              <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-6 block">
                Recommended Guides
              </span>
              <h2 className="font-display text-3xl md:text-4xl tracking-tight font-light text-text-primary mb-4">
                People who can hold the path.
              </h2>
              <p className="font-body text-sm text-text-secondary leading-relaxed">
                These guides lead programs aligned with your selected intention.
              </p>
            </div>

            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-5">
              {recommendedGuides.map((guide) => (
                <Link
                  key={guide.id}
                  href={`/teachers/${guide.id}`}
                  className="group bg-white border border-border/40 rounded-sm overflow-hidden"
                >
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image
                      src={guide.image}
                      alt={guide.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-[1500ms] group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-xl tracking-tight text-text-primary group-hover:text-accent-sage-dark transition-colors">
                      {guide.name}
                    </h3>
                    <p className="font-body text-[10px] uppercase tracking-[0.15em] text-text-secondary font-semibold mt-1">
                      {guide.specialty}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-bg-primary py-20 md:py-28">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div>
              <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent-sage-dark mb-6 block">
                Your Timeline
              </span>
              <h2 className="font-display text-3xl md:text-5xl tracking-tight font-light text-text-primary mb-6">
                A gentle path into commitment.
              </h2>
              <div className="flex flex-col gap-6">
                {["Consult", "Begin", "Deepen"].map((step, index) => (
                  <div key={step} className="flex gap-5">
                    <span className="font-display text-4xl text-accent-sage-dark/30 leading-none">
                      {(index + 1).toString().padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-body text-sm uppercase tracking-[0.2em] font-semibold text-text-primary mb-2">
                        {step}
                      </h3>
                      <p className="font-body text-sm text-text-secondary leading-relaxed">
                        {index === 0
                          ? "Share your goals, schedule, and concerns so we can match your starting point."
                          : index === 1
                            ? "Attend a guided first class or private session designed around your intention."
                            : "Move into a program, membership, or retreat when the practice is ready to expand."}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-bg-dark text-white rounded-sm p-8 md:p-10">
              <h3 className="font-display text-3xl tracking-tight mb-8">
                Why this path works.
              </h3>
              <ul className="flex flex-col gap-5 mb-10">
                {BENEFITS.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent-gold shrink-0 mt-0.5" />
                    <span className="font-body text-sm text-white/70 leading-relaxed">
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>
              <Button asChild size="lg" className="bg-accent-gold text-bg-dark hover:bg-accent-gold/90">
                <Link href={`/book?program=${primaryProgram.id}&goal=${encodeURIComponent(selectedGoal)}`}>
                  Request Your First Session
                </Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

function Meta({
  icon,
  label,
  value,
}: {
  icon?: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="border border-border/40 rounded-sm p-4">
      <span className="text-[9px] uppercase tracking-[0.2em] text-text-secondary font-semibold block mb-2">
        {label}
      </span>
      <div className="flex items-center gap-2 font-body text-xs font-semibold text-text-primary">
        {icon}
        {value}
      </div>
    </div>
  );
}
