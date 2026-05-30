"use client";

import * as React from "react";
import { motion, type HTMLMotionProps, type Variants } from "framer-motion";

import {
  fadeIn,
  scaleIn,
  slideDown,
  slideLeft,
  slideRight,
  slideUp,
  VIEWPORT_DEFAULTS,
} from "@/lib/motion";

const PRESETS = {
  fade: fadeIn,
  "slide-up": slideUp,
  "slide-down": slideDown,
  "slide-left": slideLeft,
  "slide-right": slideRight,
  scale: scaleIn,
} as const;

export type RevealPreset = keyof typeof PRESETS;

export type RevealProps = Omit<
  HTMLMotionProps<"div">,
  "variants" | "initial" | "animate" | "whileInView" | "custom"
> & {
  preset?: RevealPreset;
  variants?: Variants;
  delay?: number;
  once?: boolean;
  amount?: number | "some" | "all";
  margin?: string;
  /** Use animate instead of whileInView (e.g. for above-the-fold hero content). */
  immediate?: boolean;
};

export function Reveal({
  preset = "slide-up",
  variants,
  delay = 0,
  once = VIEWPORT_DEFAULTS.once,
  amount = VIEWPORT_DEFAULTS.amount,
  margin,
  immediate = false,
  children,
  ...rest
}: RevealProps) {
  const v = variants ?? PRESETS[preset];

  if (immediate) {
    return (
      <motion.div
        initial="hidden"
        animate="visible"
        variants={v}
        custom={delay}
        {...rest}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount, ...(margin ? { margin } : {}) }}
      variants={v}
      custom={delay}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
