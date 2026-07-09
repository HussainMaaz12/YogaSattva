import type { Variants } from "framer-motion";

// Reusable transition presets based on globals.css tokens
export const TRANSITIONS = {
  standard: { type: "tween", ease: [0.4, 0, 0.2, 1], duration: 0.4 },
  smooth: { type: "tween", ease: [0.2, 0.8, 0.2, 1], duration: 0.7 },
  cinematic: { type: "tween", ease: [0.2, 0.8, 0.2, 1], duration: 2.5 },
  spring: { type: "spring", bounce: 0.15, duration: 0.5 },
} as const;

// Motion Variants
export const FadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1, 
    transition: TRANSITIONS.smooth 
  },
};

export const FadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: TRANSITIONS.smooth 
  },
};

export const Reveal: Variants = {
  hidden: { opacity: 0, y: "100%" },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: TRANSITIONS.cinematic 
  },
};

export const Scale: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    transition: TRANSITIONS.smooth 
  },
};

export const StaggerContainer = (staggerChildren: number = 0.1, delayChildren: number = 0): Variants => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
});

export const PageTransition: Variants = {
  hidden: { opacity: 0, filter: "blur(10px)" },
  visible: { 
    opacity: 1, 
    filter: "blur(0px)",
    transition: TRANSITIONS.smooth 
  },
  exit: { 
    opacity: 0, 
    filter: "blur(10px)",
    transition: TRANSITIONS.standard 
  }
};

export const HoverLift: Variants = {
  rest: { y: 0, scale: 1 },
  hover: { 
    y: -8, 
    scale: 1.02, 
    transition: TRANSITIONS.standard 
  },
};

export const ImageReveal: Variants = {
  hidden: { opacity: 0, scale: 1.1, filter: "blur(20px)" },
  visible: { 
    opacity: 1, 
    scale: 1, 
    filter: "blur(0px)",
    transition: TRANSITIONS.cinematic 
  },
};
