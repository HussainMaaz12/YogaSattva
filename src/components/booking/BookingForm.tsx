"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PROGRAMS, GOALS, type TimeSlot } from "@/constants/programs";
import { INSTRUCTORS } from "@/constants/instructors";
import { cn } from "@/lib/utils";

const BOOKING_TYPES = ["First Class", "Private Session", "Membership", "Retreat"] as const;
const TIMES: TimeSlot[] = ["Morning", "Afternoon", "Evening", "Weekend"];

interface BookingFormProps {
  defaultProgram?: string;
  defaultGuide?: string;
  defaultGoal?: string;
  defaultType?: string;
}

export function BookingForm({
  defaultProgram,
  defaultGuide,
  defaultGoal,
  defaultType,
}: BookingFormProps) {
  const [bookingType, setBookingType] = useState<(typeof BOOKING_TYPES)[number]>(
    defaultType === "retreat"
      ? "Retreat"
      : defaultType === "membership"
        ? "Membership"
        : defaultGuide
          ? "Private Session"
          : "First Class"
  );
  const [selectedProgram, setSelectedProgram] = useState(defaultProgram ?? PROGRAMS[0].id);
  const [selectedGuide, setSelectedGuide] = useState(defaultGuide ?? "");
  const [selectedGoal, setSelectedGoal] = useState(defaultGoal ?? "Reduce Stress");
  const [selectedTime, setSelectedTime] = useState<TimeSlot>("Morning");
  const [submitted, setSubmitted] = useState(false);

  const guideOptions = useMemo(() => {
    const program = PROGRAMS.find((item) => item.id === selectedProgram);
    return INSTRUCTORS.filter((instructor) =>
      program ? instructor.id === program.instructorId || instructor.id === selectedGuide : true
    );
  }, [selectedGuide, selectedProgram]);

  if (submitted) {
    return (
      <div className="bg-white border border-border/40 rounded-sm p-8 md:p-12 text-center">
        <CheckCircle2 className="w-10 h-10 text-accent-sage-dark mx-auto mb-6" />
        <h2 className="font-display text-3xl md:text-4xl tracking-tight text-text-primary mb-4">
          Your request is received.
        </h2>
        <p className="font-body text-sm md:text-base text-text-secondary leading-relaxed max-w-xl mx-auto mb-8">
          A YogaSattva guide will review your preferences and follow up with a personalized first-session recommendation.
        </p>
        <Button asChild>
          <Link href="/programs">
            Continue Exploring
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
      className="bg-white border border-border/40 rounded-sm p-6 md:p-10"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
        <Field label="Name" name="name" autoComplete="name" required />
        <Field label="Email" name="email" type="email" autoComplete="email" required />
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" />
        <Field label="Age" name="age" type="number" min={13} max={100} />

        <div className="md:col-span-2">
          <SegmentedControl
            label="Booking Type"
            options={BOOKING_TYPES}
            value={bookingType}
            onChange={setBookingType}
          />
        </div>

        <label className="flex flex-col gap-2">
          <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-text-secondary">
            Program
          </span>
          <select
            value={selectedProgram}
            onChange={(event) => setSelectedProgram(event.target.value)}
            className="h-12 rounded-sm border border-border/80 bg-accent-sage/5 px-4 font-body text-sm text-text-primary focus:outline-none focus:ring-1 focus:ring-accent-sage focus:border-accent-sage transition-colors"
          >
            {PROGRAMS.map((program) => (
              <option key={program.id} value={program.id}>
                {program.title}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-text-secondary">
            Preferred Guide
          </span>
          <select
            value={selectedGuide}
            onChange={(event) => setSelectedGuide(event.target.value)}
            className="h-12 rounded-sm border border-border/80 bg-accent-sage/5 px-4 font-body text-sm text-text-primary focus:outline-none focus:ring-1 focus:ring-accent-sage focus:border-accent-sage transition-colors"
          >
            <option value="">Best match for me</option>
            {guideOptions.map((guide) => (
              <option key={guide.id} value={guide.id}>
                {guide.name}
              </option>
            ))}
          </select>
        </label>

        <div className="md:col-span-2">
          <SegmentedControl
            label="Wellness Goal"
            options={GOALS.map((goal) => goal.id)}
            value={selectedGoal}
            onChange={setSelectedGoal}
          />
        </div>

        <div className="md:col-span-2">
          <SegmentedControl
            label="Preferred Practice Time"
            options={TIMES}
            value={selectedTime}
            onChange={setSelectedTime}
          />
        </div>

        <label className="md:col-span-2 flex flex-col gap-2">
          <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-text-secondary">
            Notes
          </span>
          <textarea
            name="message"
            rows={5}
            placeholder="Tell us about injuries, stress, goals, schedule, or anything you want your guide to know."
            className="rounded-sm border border-border/80 bg-accent-sage/5 px-4 py-3 font-body text-sm text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:ring-1 focus:ring-accent-sage focus:border-accent-sage transition-colors"
          />
        </label>
      </div>

      <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="font-body text-xs text-text-secondary leading-relaxed max-w-md">
          No payment is collected here. We will confirm the best session, guide, and time before booking.
        </p>
        <Button type="submit" size="lg" className="bg-accent-sage text-white hover:bg-accent-sage-dark shadow-sm">
          Request Booking
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-text-secondary">
        {label}
      </span>
      <input
        {...props}
        className="h-12 rounded-sm border border-border/80 bg-accent-sage/5 px-4 font-body text-sm text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:ring-1 focus:ring-accent-sage focus:border-accent-sage transition-colors"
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
  value: T | string;
  onChange: (value: T) => void;
}) {
  return (
    <fieldset>
      <legend className="text-[10px] uppercase tracking-[0.2em] font-semibold text-text-secondary mb-3">
        {label}
      </legend>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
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
                  ? "border-accent-sage bg-accent-sage text-white shadow-sm"
                  : "border-border/80 bg-accent-sage/5 text-text-secondary hover:border-accent-sage/50 hover:text-accent-sage-dark"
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
