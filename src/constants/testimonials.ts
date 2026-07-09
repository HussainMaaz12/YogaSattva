export type Testimonial = {
  id: string;
  name: string;
  journeyDuration: string;
  goal: string;
  quote: string;
  transformation: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Claire M.",
    journeyDuration: "8 months",
    goal: "Lose Weight",
    quote:
      "I tried every gym, every diet. Yoga was the first thing that changed how I felt about my body — not just how it looked.",
    transformation:
      "Lost 12kg and discovered a relationship with movement that finally feels sustainable.",
  },
  {
    id: "t2",
    name: "James R.",
    journeyDuration: "6 months",
    goal: "Reduce Stress",
    quote:
      "I was sleeping 4 hours a night and running on cortisol. The Stillness Project gave me my nights back.",
    transformation:
      "Went from chronic insomnia to consistent 7-hour sleep within 6 weeks of daily practice.",
  },
  {
    id: "t3",
    name: "Priya S.",
    journeyDuration: "1 year",
    goal: "Begin Yoga",
    quote:
      "I could barely touch my toes when I started. Now I teach my friends. Elena made me believe I belonged here.",
    transformation:
      "From complete beginner to completing the Advanced Practice program in 12 months.",
  },
  {
    id: "t4",
    name: "Tom L.",
    journeyDuration: "4 months",
    goal: "Build Strength",
    quote:
      "I came from weightlifting and expected yoga to be easy. Marcus humbled me on day one — and built me back stronger.",
    transformation:
      "Gained functional mobility while maintaining muscle mass. No more chronic back pain.",
  },
  {
    id: "t5",
    name: "Aisha K.",
    journeyDuration: "10 months",
    goal: "Heal & Recover",
    quote:
      "After my surgery, Dr. Maya's program was the only thing that didn't feel like it was pushing too hard. It met me exactly where I was.",
    transformation:
      "Full recovery from knee surgery with zero setbacks. Returned to running within 8 months.",
  },
];
