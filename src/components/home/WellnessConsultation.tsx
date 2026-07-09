"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const EXPERIENCE_LEVELS = ["Beginner", "Intermediate", "Advanced"] as const;
const PRACTICE_TIMES = ["Morning", "Afternoon", "Evening", "Weekend"] as const;
const WELLNESS_GOALS = [
  "Lose Weight",
  "Reduce Stress",
  "Meditation",
  "Improve Flexibility",
  "Heal & Recover",
  "Build Strength",
] as const;
const PRIMARY_CONCERNS = [
  "Stress",
  "Low Energy",
  "Chronic Pain",
  "Sleep",
  "Confidence",
  "Consistency",
] as const;

export function WellnessConsultation() {
  const [experience, setExperience] = useState<(typeof EXPERIENCE_LEVELS)[number]>("Beginner");
  const [goal, setGoal] = useState<(typeof WELLNESS_GOALS)[number]>("Reduce Stress");
  const [practiceTime, setPracticeTime] = useState<(typeof PRACTICE_TIMES)[number]>("Morning");
  const [concern, setConcern] = useState<(typeof PRIMARY_CONCERNS)[number]>("Stress");
  const [submitted, setSubmitted] = useState(false);

  return (
    <Section className="bg-[linear-gradient(180deg,rgba(122,158,139,0.16)_0%,rgba(122,158,139,0.08)_48%,rgba(250,248,245,1)_100%)] py-24 md:py-36 border-y border-accent-sage/20">
      <Container size="lg">
        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-8 lg:gap-12 items-start">
          <div className="lg:sticky lg:top-32 bg-accent-sage-dark text-white rounded-sm p-8 md:p-10 shadow-[0_24px_70px_rgba(31,31,29,0.14)]">
            <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-white/75 mb-6 block">
              Consultation
            </span>
            <h2 className="font-display text-4xl md:text-6xl tracking-tight font-light leading-[1.08] mb-8">
              Let&apos;s find your
              <br />
              <span className="italic">perfect practice.</span>
            </h2>
            <p className="font-body text-sm md:text-base text-white/78 leading-relaxed max-w-md mb-8">
              A quiet, guided intake for visitors who know what they want to feel but not which program to choose.
            </p>
            <div className="border-l border-white/30 pl-6">
              <p className="font-display italic text-xl md:text-2xl leading-snug">
                Your plan should begin with your life, not our schedule.
              </p>
            </div>
          </div>

          {submitted ? (
            <div className="bg-white border border-accent-sage/25 rounded-sm p-8 md:p-12 text-center shadow-[0_22px_65px_rgba(102,120,95,0.14)]">
              <CheckCircle2 className="w-10 h-10 text-accent-sage-dark mx-auto mb-6" />
              <h3 className="font-display text-3xl md:text-4xl tracking-tight text-text-primary mb-4">
                Your practice plan is underway.
              </h3>
              <p className="font-body text-sm md:text-base text-text-secondary leading-relaxed max-w-xl mx-auto mb-8">
                We will use your goal, timing, and experience level to recommend a starting program and guide.
              </p>
              <Button asChild className="bg-text-primary text-white hover:bg-text-secondary">
                <Link href={`/journeys?intent=${goalToIntent(goal)}`}>
                  Preview Your Journey
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          ) : (
            <form
              onSubmit={(event) => {
                event.preventDefault();
                setSubmitted(true);
              }}
              className="space-y-4"
            >
              <FormGroup title="Your Details" description="Start with the basics so a guide can follow up personally.">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
                  <Field label="Name" name="name" autoComplete="name" required />
                  <Field label="Email" name="email" type="email" autoComplete="email" required />
                  <Field label="Phone" name="phone" type="tel" autoComplete="tel" />
                  <Field label="Age" name="age" type="number" min={13} max={100} />
                </div>
              </FormGroup>

              <FormGroup title="Practice Fit" description="Choose what best matches your body, schedule, and intention.">
                <div className="space-y-6">
                  <SegmentedControl
                    label="Experience Level"
                    options={EXPERIENCE_LEVELS}
                    value={experience}
                    onChange={setExperience}
                  />
                  <SegmentedControl
                    label="Wellness Goal"
                    options={WELLNESS_GOALS}
                    value={goal}
                    onChange={setGoal}
                  />
                  <SegmentedControl
                    label="Preferred Practice Time"
                    options={PRACTICE_TIMES}
                    value={practiceTime}
                    onChange={setPracticeTime}
                  />
                  <SegmentedControl
                    label="Primary Concern"
                    options={PRIMARY_CONCERNS}
                    value={concern}
                    onChange={setConcern}
                  />
                </div>
              </FormGroup>

              <FormGroup title="Anything Else?" description="Share injuries, stress patterns, goals, or timing constraints.">
                <label className="flex flex-col gap-2">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-accent-sage-dark">
                    Message
                  </span>
                  <textarea
                    name="message"
                    rows={5}
                    placeholder="Tell us what you want your practice to change."
                    className={fieldClassName("min-h-32 resize-y py-3")}
                  />
                </label>
              </FormGroup>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-sm border border-accent-sage/20 bg-white/80 p-5 shadow-[0_14px_35px_rgba(102,120,95,0.08)]">
                <p className="font-body text-xs text-text-secondary leading-relaxed max-w-md">
                  We will respond with one recommended program, one guide, and the best first booking option.
                </p>
                <Button
                  type="submit"
                  size="lg"
                  className="h-auto min-h-14 w-full sm:w-auto bg-accent-sage-dark px-6 py-4 text-center leading-snug text-white whitespace-normal hover:bg-text-primary"
                >
                  Receive Your Personalized Practice Plan
                </Button>
              </div>
            </form>
          )}
        </div>
      </Container>
    </Section>
  );
}

function FormGroup({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="rounded-sm border border-accent-sage/25 bg-white p-5 md:p-6 shadow-[0_18px_45px_rgba(102,120,95,0.10)]">
      <legend className="font-display text-2xl tracking-tight text-text-primary">
        {title}
      </legend>
      <div className="mb-5">
        <p className="font-body text-xs md:text-sm text-text-secondary leading-relaxed mt-1">
          {description}
        </p>
      </div>
      {children}
    </fieldset>
  );
}

function Field({
  label,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-accent-sage-dark">
        {label}
      </span>
      <input
        {...props}
        className={fieldClassName("h-12")}
      />
    </label>
  );
}

function SegmentedControl<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <fieldset>
      <legend className="text-[10px] uppercase tracking-[0.2em] font-semibold text-text-secondary mb-3">
        {label}
      </legend>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
        {options.map((option) => {
          const isActive = value === option;

          return (
            <button
              key={option}
              type="button"
              onClick={() => onChange(option)}
              className={cn(
                "min-h-11 rounded-sm border px-3 py-2 font-body text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent",
                isActive
                  ? "border-accent-sage-dark bg-accent-sage-dark text-white shadow-[0_10px_24px_rgba(102,120,95,0.22)]"
                  : "border-accent-sage/25 bg-[#F8FAF4] text-text-secondary hover:border-accent-sage-dark hover:text-text-primary"
              )}
              aria-pressed={isActive}
            >
              {option}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function fieldClassName(className?: string) {
  return cn(
    "w-full rounded-sm border border-accent-sage/35 bg-[#F8FAF4] px-4 font-body text-sm text-text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] placeholder:text-text-secondary/50 transition-colors focus:outline-none focus:border-accent-sage-dark focus:bg-white focus:ring-2 focus:ring-accent-sage/25",
    className
  );
}

function goalToIntent(goal: string) {
  const intents: Record<string, string> = {
    "Lose Weight": "weight-loss",
    "Reduce Stress": "mind-meditation",
    Meditation: "mind-meditation",
    "Improve Flexibility": "strength-flexibility",
    "Heal & Recover": "healing-recovery",
    "Build Strength": "strength-flexibility",
  };

  return intents[goal] ?? "beginner";
}
