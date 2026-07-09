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
      <div className="bg-black/40 backdrop-blur-2xl border border-white/10 rounded-xl p-8 md:p-16 text-center shadow-2xl">
        <CheckCircle2 className="w-12 h-12 text-accent-sage mx-auto mb-6" />
        <h2 className="font-display text-3xl md:text-5xl tracking-tight text-white mb-6">
          Your request is received.
        </h2>
        <p className="font-body text-sm md:text-lg text-white/80 leading-relaxed max-w-xl mx-auto mb-10">
          A YogaSattva guide will review your preferences and follow up with a personalized first-session recommendation.
        </p>
        <Button asChild className="bg-white text-bg-dark hover:bg-white/90">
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
      className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-12 shadow-2xl"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        <Field label="Name" name="name" autoComplete="name" required />
        <Field label="Email" name="email" type="email" autoComplete="email" required />
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" />
        <Field label="Age" name="age" type="number" min={13} max={100} />

        <div className="md:col-span-2 mt-4">
          <SegmentedControl
            label="Booking Type"
            options={BOOKING_TYPES}
            value={bookingType}
            onChange={setBookingType}
          />
        </div>

        <label className="flex flex-col gap-3 mt-2">
          <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-white/70">
            Program
          </span>
          <select
            value={selectedProgram}
            onChange={(event) => setSelectedProgram(event.target.value)}
            className="h-14 rounded-lg border border-white/20 bg-white/5 px-4 font-body text-sm text-white focus:outline-none focus:ring-1 focus:ring-accent-sage focus:border-accent-sage transition-colors appearance-none"
            style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='white'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center', backgroundSize: '1.2em' }}
          >
            {PROGRAMS.map((program) => (
              <option key={program.id} value={program.id} className="bg-bg-dark text-white">
                {program.title}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-3 mt-2">
          <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-white/70">
            Preferred Guide
          </span>
          <select
            value={selectedGuide}
            onChange={(event) => setSelectedGuide(event.target.value)}
            className="h-14 rounded-lg border border-white/20 bg-white/5 px-4 font-body text-sm text-white focus:outline-none focus:ring-1 focus:ring-accent-sage focus:border-accent-sage transition-colors appearance-none"
            style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='white'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center', backgroundSize: '1.2em' }}
          >
            <option value="" className="bg-bg-dark text-white">Best match for me</option>
            {guideOptions.map((guide) => (
              <option key={guide.id} value={guide.id} className="bg-bg-dark text-white">
                {guide.name}
              </option>
            ))}
          </select>
        </label>

        <div className="md:col-span-2 mt-4">
          <SegmentedControl
            label="Wellness Goal"
            options={GOALS.map((goal) => goal.id)}
            value={selectedGoal}
            onChange={setSelectedGoal}
          />
        </div>

        <div className="md:col-span-2 mt-4">
          <SegmentedControl
            label="Preferred Practice Time"
            options={TIMES}
            value={selectedTime}
            onChange={setSelectedTime}
          />
        </div>

        <label className="md:col-span-2 flex flex-col gap-3 mt-4">
          <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-white/70">
            Notes
          </span>
          <textarea
            name="message"
            rows={5}
            placeholder="Tell us about injuries, stress, goals, schedule, or anything you want your guide to know."
            className="rounded-lg border border-white/20 bg-white/5 px-5 py-4 font-body text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-1 focus:ring-accent-sage focus:border-accent-sage transition-colors resize-none"
          />
        </label>
      </div>

      <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-white/10">
        <p className="font-body text-sm text-white/60 leading-relaxed max-w-md text-center md:text-left">
          No payment is collected here. We will confirm the best session, guide, and time before booking.
        </p>
        <Button type="submit" size="lg" className="w-full md:w-auto bg-accent-sage text-white hover:bg-accent-sage-dark shadow-xl hover:shadow-accent-sage/20 px-12 h-14 rounded-lg">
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
    <label className="flex flex-col gap-3">
      <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-white/70">
        {label}
      </span>
      <input
        {...props}
        className="h-14 rounded-lg border border-white/20 bg-white/5 px-5 font-body text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-1 focus:ring-accent-sage focus:border-accent-sage transition-colors"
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
      <legend className="text-[11px] uppercase tracking-[0.2em] font-semibold text-white/70 mb-4">
        {label}
      </legend>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {options.map((option) => {
          const isActive = value === option;

          return (
            <button
              key={option}
              type="button"
              onClick={() => onChange(option)}
              className={cn(
                "min-h-[3rem] rounded-lg border px-4 py-2 font-body text-xs md:text-sm transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-sage",
                isActive
                  ? "border-accent-sage bg-accent-sage text-white shadow-lg shadow-accent-sage/20 font-semibold"
                  : "border-white/10 bg-white/5 text-white/70 hover:border-white/30 hover:bg-white/10 hover:text-white"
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
