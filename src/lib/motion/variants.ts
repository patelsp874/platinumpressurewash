import type { Variants } from "framer-motion";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
const DURATION = 0.6;
const DURATION_FAST = 0.45;
const DISTANCE = 28;

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    transition: { duration: DURATION, delay, ease: EASE_OUT },
  }),
};

export const slideUp: Variants = {
  hidden: { opacity: 0, y: DISTANCE },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: DURATION, delay, ease: EASE_OUT },
  }),
};

export const slideDown: Variants = {
  hidden: { opacity: 0, y: -DISTANCE },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: DURATION, delay, ease: EASE_OUT },
  }),
};

export const slideLeft: Variants = {
  hidden: { opacity: 0, x: DISTANCE },
  visible: (delay: number = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: DURATION, delay, ease: EASE_OUT },
  }),
};

export const slideRight: Variants = {
  hidden: { opacity: 0, x: -DISTANCE },
  visible: (delay: number = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: DURATION, delay, ease: EASE_OUT },
  }),
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: DURATION, delay, ease: EASE_OUT },
  }),
};

export const staggerContainer = (
  staggerChildren: number = 0.08,
  delayChildren: number = 0,
): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren, delayChildren },
  },
});

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION_FAST, ease: EASE_OUT },
  },
};

export const VIEWPORT_DEFAULTS = { once: true, amount: 0.25 } as const;
