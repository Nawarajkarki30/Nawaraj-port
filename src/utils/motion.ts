import type { Transition, Variants } from 'motion/react';

// Standardized easing curves
export const easeOutExpo = [0.16, 1, 0.3, 1] as const;
export const easeInOutCubic = [0.65, 0, 0.35, 1] as const;

// Transition durations adhering to design spec:
// Fast feedback: 150-220ms
// Standard transitions: 250-400ms
// Editorial reveals: 450-700ms
export const transitionFast: Transition = {
  duration: 0.18,
  ease: easeOutExpo,
};

export const transitionStandard: Transition = {
  duration: 0.32,
  ease: easeOutExpo,
};

export const transitionEditorial: Transition = {
  duration: 0.58,
  ease: easeOutExpo,
};

// Motion Variants for clean editorial reveals
export const fadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: transitionEditorial,
  },
};

export const fadeInVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: transitionStandard,
  },
};

export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

export const cardHoverVariants: Variants = {
  initial: {
    y: 0,
  },
  hover: {
    y: -3,
    transition: transitionFast,
  },
};
