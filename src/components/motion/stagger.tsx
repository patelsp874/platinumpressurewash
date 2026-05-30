"use client";

import * as React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";

import {
  staggerContainer,
  staggerItem,
  VIEWPORT_DEFAULTS,
} from "@/lib/motion";

export type StaggerProps = Omit<
  HTMLMotionProps<"div">,
  "initial" | "animate" | "whileInView" | "variants"
> & {
  stagger?: number;
  delay?: number;
  once?: boolean;
  amount?: number | "some" | "all";
  margin?: string;
  /** Use animate instead of whileInView (e.g. above-the-fold). */
  immediate?: boolean;
};

export function Stagger({
  stagger = 0.08,
  delay = 0,
  once = VIEWPORT_DEFAULTS.once,
  amount = VIEWPORT_DEFAULTS.amount,
  margin,
  immediate = false,
  children,
  ...rest
}: StaggerProps) {
  const variants = staggerContainer(stagger, delay);

  if (immediate) {
    return (
      <motion.div
        initial="hidden"
        animate="visible"
        variants={variants}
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
      variants={variants}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export type StaggerItemProps = Omit<HTMLMotionProps<"div">, "variants">;

export function StaggerItem({ children, ...rest }: StaggerItemProps) {
  return (
    <motion.div variants={staggerItem} {...rest}>
      {children}
    </motion.div>
  );
}
