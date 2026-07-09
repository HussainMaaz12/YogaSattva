// ─────────────────────────────────────────────
// Programs Data — Goal-Based Discovery Model
// ─────────────────────────────────────────────

export type WellnessGoal =
  | "Lose Weight"
  | "Reduce Stress"
  | "Improve Flexibility"
  | "Build Strength"
  | "Heal & Recover"
  | "Begin Yoga"
  | "Deepen Practice"
  | "Improve Sleep";

export type TimeSlot = "Morning" | "Afternoon" | "Evening" | "Weekend";

export type Program = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  goals: WellnessGoal[];
  yogaStyle: string; // Internal — Vinyasa, Hatha, Yin, etc.
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "All Levels";
  intensity: "Gentle" | "Moderate" | "Vigorous";
  schedule: string;
  timeSlots: TimeSlot[];
  instructorId: string;
  highlights: string[];
  ctaText: string;
  ctaLink: string;
  featured?: boolean;
};

export type GoalMeta = {
  id: WellnessGoal;
  emoji: string;
  headline: string;
  subheadline: string;
  heroStatement: string;
};

export const GOALS: GoalMeta[] = [
  {
    id: "Begin Yoga",
    emoji: "🌿",
    headline: "New to Yoga",
    subheadline: "Start with confidence",
    heroStatement: "Every expert was once a beginner.",
  },
  {
    id: "Lose Weight",
    emoji: "🔥",
    headline: "Lose Weight",
    subheadline: "Dynamic, calorie-burning flows",
    heroStatement: "Transform your body through movement.",
  },
  {
    id: "Reduce Stress",
    emoji: "🧘",
    headline: "Find Calm",
    subheadline: "Breathwork and meditation",
    heroStatement: "Stillness is the highest form of strength.",
  },
  {
    id: "Build Strength",
    emoji: "💪",
    headline: "Build Strength",
    subheadline: "Power, endurance, and control",
    heroStatement: "Strength begins where comfort ends.",
  },
  {
    id: "Heal & Recover",
    emoji: "❤️",
    headline: "Heal & Recover",
    subheadline: "Gentle restoration",
    heroStatement: "Healing is not linear. It is practice.",
  },
  {
    id: "Deepen Practice",
    emoji: "✨",
    headline: "Deepen Practice",
    subheadline: "Advanced techniques and philosophy",
    heroStatement: "The mat is a mirror.",
  },
  {
    id: "Improve Flexibility",
    emoji: "🌊",
    headline: "Improve Flexibility",
    subheadline: "Unlock your body's range",
    heroStatement: "Flexibility is freedom in the body.",
  },
  {
    id: "Improve Sleep",
    emoji: "🌙",
    headline: "Improve Sleep",
    subheadline: "Evening wind-down rituals",
    heroStatement: "Rest is not a reward. It is a practice.",
  },
];

export const PROGRAMS: Program[] = [
  {
    id: "foundations-flow",
    title: "The Foundations Flow",
    subtitle: "Where every journey begins",
    description:
      "A carefully structured 4-week program that builds your practice from the ground up. Learn alignment, breathwork, and the philosophy that makes yoga transformative — not just exercise.",
    image:
      "/images/unsplash-1599901860904-17e6ed7083a0.jpg",
    goals: ["Begin Yoga", "Improve Flexibility"],
    yogaStyle: "Hatha",
    duration: "4 Weeks",
    level: "Beginner",
    intensity: "Gentle",
    schedule: "Mon, Wed, Fri · 9:00 AM",
    timeSlots: ["Morning"],
    instructorId: "elena-rossi",
    highlights: [
      "Master 30 foundational postures",
      "Develop diaphragmatic breathing",
      "Build confidence on the mat",
    ],
    ctaText: "Start Your Foundation",
    ctaLink: "/book?program=foundations-flow",
    featured: true,
  },
  {
    id: "ignite-vinyasa",
    title: "Ignite Vinyasa",
    subtitle: "Where discipline meets fire",
    description:
      "High-energy, calorie-burning vinyasa sequences designed to sculpt lean muscle and elevate your cardiovascular health. Every class is a full-body challenge.",
    image:
      "/images/unsplash-1603988363607-e1e4a66962c6.jpg",
    goals: ["Lose Weight", "Build Strength"],
    yogaStyle: "Vinyasa",
    duration: "6 Weeks",
    level: "Intermediate",
    intensity: "Vigorous",
    schedule: "Tue, Thu, Sat · 7:00 AM",
    timeSlots: ["Morning", "Weekend"],
    instructorId: "marcus-chen",
    highlights: [
      "Burn 400–600 calories per session",
      "Build functional, lean muscle",
      "Improve cardiovascular endurance",
    ],
    ctaText: "Ignite Your Practice",
    ctaLink: "/book?program=ignite-vinyasa",
    featured: true,
  },
  {
    id: "stillness-project",
    title: "The Stillness Project",
    subtitle: "Silence is the loudest teacher",
    description:
      "A guided meditation and breathwork program that systematically reduces cortisol, trains focus, and cultivates an unshakeable inner calm. No flexibility required.",
    image:
      "/images/unsplash-1528319725582-ddc096101511.jpg",
    goals: ["Reduce Stress", "Improve Sleep"],
    yogaStyle: "Meditation",
    duration: "Ongoing",
    level: "All Levels",
    intensity: "Gentle",
    schedule: "Daily · 6:30 AM & 8:00 PM",
    timeSlots: ["Morning", "Evening"],
    instructorId: "sarah-jenkins",
    highlights: [
      "Lower cortisol within 2 weeks",
      "Learn 5 meditation techniques",
      "Build a daily mindfulness habit",
    ],
    ctaText: "Find Stillness",
    ctaLink: "/book?program=stillness-project",
    featured: true,
  },
  {
    id: "restorative-healing",
    title: "Restorative Healing",
    subtitle: "Permission to slow down",
    description:
      "Gentle, prop-supported postures held for extended durations. Designed for injury recovery, chronic pain, or anyone who needs to press pause and let the body repair.",
    image:
      "/images/unsplash-1518611012118-696072aa579a.jpg",
    goals: ["Heal & Recover", "Reduce Stress", "Improve Sleep"],
    yogaStyle: "Restorative",
    duration: "8 Weeks",
    level: "All Levels",
    intensity: "Gentle",
    schedule: "Mon, Wed · 5:30 PM",
    timeSlots: ["Afternoon", "Evening"],
    instructorId: "maya-patel",
    highlights: [
      "Somatic tension release protocols",
      "Joint mobility rehabilitation",
      "Nervous system regulation",
    ],
    ctaText: "Begin Your Recovery",
    ctaLink: "/book?program=restorative-healing",
  },
  {
    id: "power-and-grace",
    title: "Power & Grace",
    subtitle: "Redefine your limits",
    description:
      "An advanced program bridging the gap between raw strength and fluid mobility. Challenging holds, arm balances, and deep stretching that fundamentally changes how you move.",
    image:
      "/images/unsplash-1552196563-55259259a60b.jpg",
    goals: ["Build Strength", "Improve Flexibility", "Deepen Practice"],
    yogaStyle: "Power Yoga",
    duration: "12 Weeks",
    level: "Advanced",
    intensity: "Vigorous",
    schedule: "Tue, Thu · 6:00 AM",
    timeSlots: ["Morning"],
    instructorId: "david-kim",
    highlights: [
      "Master arm balances and inversions",
      "Increase active range of motion by 40%",
      "Develop core strength through holds",
    ],
    ctaText: "Build Your Power",
    ctaLink: "/book?program=power-and-grace",
  },
  {
    id: "yin-deep-stretch",
    title: "Yin Deep Stretch",
    subtitle: "Where patience becomes power",
    description:
      "Long-held, floor-based postures that target the deep connective tissue — fascia, ligaments, and joints. A meditative practice that cultivates radical patience.",
    image:
      "/images/unsplash-1545389336-cf090694435e.jpg",
    goals: ["Improve Flexibility", "Reduce Stress", "Improve Sleep"],
    yogaStyle: "Yin",
    duration: "Ongoing",
    level: "All Levels",
    intensity: "Gentle",
    schedule: "Sun · 10:00 AM, Wed · 7:30 PM",
    timeSlots: ["Morning", "Evening", "Weekend"],
    instructorId: "sarah-jenkins",
    highlights: [
      "Hold postures for 3–5 minutes",
      "Target deep connective tissue",
      "Cultivate meditative awareness",
    ],
    ctaText: "Stretch Deeper",
    ctaLink: "/book?program=yin-deep-stretch",
  },
  {
    id: "morning-ritual",
    title: "Morning Ritual",
    subtitle: "Own your first hour",
    description:
      "A 45-minute sunrise practice combining gentle flow, breathwork, and intention-setting. The single most impactful habit you can build for long-term wellbeing.",
    image:
      "/images/unsplash-1506126613408-eca07ce68773.jpg",
    goals: ["Begin Yoga", "Reduce Stress", "Improve Sleep"],
    yogaStyle: "Hatha Flow",
    duration: "Ongoing",
    level: "Beginner",
    intensity: "Moderate",
    schedule: "Daily · 6:00 AM",
    timeSlots: ["Morning"],
    instructorId: "elena-rossi",
    highlights: [
      "45-minute guided sunrise practice",
      "Breathwork and intention-setting",
      "Build a sustainable morning routine",
    ],
    ctaText: "Start Your Mornings",
    ctaLink: "/book?program=morning-ritual",
  },
  {
    id: "athletic-yoga",
    title: "Athletic Yoga",
    subtitle: "Train like an athlete. Move like a yogi.",
    description:
      "Designed for athletes and fitness enthusiasts. Combines yoga with functional movement patterns to prevent injury, accelerate recovery, and unlock peak performance.",
    image:
      "/images/unsplash-1591228127791-8e2eaef098d3.jpg",
    goals: ["Build Strength", "Lose Weight", "Improve Flexibility"],
    yogaStyle: "Power Vinyasa",
    duration: "8 Weeks",
    level: "Intermediate",
    intensity: "Vigorous",
    schedule: "Mon, Wed, Fri · 5:30 PM",
    timeSlots: ["Afternoon", "Evening"],
    instructorId: "marcus-chen",
    highlights: [
      "Functional movement integration",
      "Injury prevention protocols",
      "Peak performance mobility",
    ],
    ctaText: "Train Smarter",
    ctaLink: "/book?program=athletic-yoga",
  },
  {
    id: "goddess-flow",
    title: "The Goddess Flow",
    subtitle: "Honor your body's wisdom",
    description:
      "Sequences designed around the female hormonal cycle. Prenatal modifications, pelvic floor work, and practices that honor every phase of a woman's life.",
    image:
      "/images/unsplash-1517438476312-10d79c077509.jpg",
    goals: ["Heal & Recover", "Reduce Stress", "Improve Flexibility"],
    yogaStyle: "Specialty",
    duration: "Ongoing",
    level: "All Levels",
    intensity: "Moderate",
    schedule: "Tue, Thu · 10:00 AM",
    timeSlots: ["Morning"],
    instructorId: "amara-singh",
    highlights: [
      "Cycle-synced movement patterns",
      "Pelvic floor strengthening",
      "Prenatal-safe modifications",
    ],
    ctaText: "Honor Your Body",
    ctaLink: "/book?program=goddess-flow",
  },
  {
    id: "advanced-inversions",
    title: "Flight & Float",
    subtitle: "Take flight",
    description:
      "For seasoned practitioners ready to safely explore headstands, handstands, arm balances, and advanced transitions. Equal parts strength, technique, and courage.",
    image:
      "/images/unsplash-1544367567-0f2fcb009e0b.jpg",
    goals: ["Deepen Practice", "Build Strength"],
    yogaStyle: "Advanced Vinyasa",
    duration: "Ongoing",
    level: "Advanced",
    intensity: "Vigorous",
    schedule: "Sat · 8:00 AM",
    timeSlots: ["Morning", "Weekend"],
    instructorId: "julian-vance",
    highlights: [
      "Safe inversion progressions",
      "Arm balance mastery",
      "Advanced bandha technique",
    ],
    ctaText: "Challenge Yourself",
    ctaLink: "/book?program=advanced-inversions",
  },
];
