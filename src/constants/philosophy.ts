export type TimelineEvent = {
  year: string;
  title: string;
  description: string;
};

export type Value = {
  title: string;
  description: string;
};

export const TIMELINE: TimelineEvent[] = [
  {
    year: "2018",
    title: "The Concept",
    description: "Born out of frustration with the hyper-commercialization of modern yoga, founder Elena Rossi drafts the initial manifesto for a space dedicated purely to the practice.",
  },
  {
    year: "2020",
    title: "The Digital Shift",
    description: "Before laying a single brick, YogaSattva launches as a digital-only sanctuary, cultivating a global community of practitioners focused on alignment and stillness.",
  },
  {
    year: "2023",
    title: "The Physical Space",
    description: "We open the doors to our flagship studio. A space intentionally designed by minimalist architects to act as a physical buffer from the noise of the city.",
  },
  {
    year: "2026",
    title: "Global Retreats",
    description: "Expanding the philosophy beyond the studio, we begin guiding immersive, week-long transformations in deep nature settings across Bali and Italy.",
  },
];

export const VALUES: Value[] = [
  {
    title: "Stillness is a necessity.",
    description: "In a world optimized for speed, slowing down is an act of rebellion. We prioritize nervous system regulation over aesthetic achievements.",
  },
  {
    title: "Connection over perfection.",
    description: "We do not care if you can touch your toes. We care if you can stay present with the sensation of trying.",
  },
  {
    title: "The environment matters.",
    description: "Aesthetics are not superficial; they dictate how we feel. Our spaces—both physical and digital—are designed to induce calm the moment you enter them.",
  },
  {
    title: "Guidance, not instruction.",
    description: "Our teachers are guides. They do not perform; they hold space for you to do the work.",
  },
];
