"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type FadeInProps = {
  children: ReactNode;
  className?: string;
  /** Delay in seconds — stagger sibling elements with 0.1–0.15 steps */
  delay?: number;
  /** Vertical travel distance in px before settling */
  y?: number;
};

/**
 * Scroll-triggered fade-in wrapper.
 * Animates once when ~20% of the element enters the viewport.
 */
export default function FadeIn({
  children,
  className,
  delay = 0,
  y = 28,
}: FadeInProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.div>
  );
}
