"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Transition } from "framer-motion";

export function HeroAccents() {
  const shouldReduceMotion = useReducedMotion();

  const floatTransition = (duration: number, delay = 0): Transition => ({
    duration,
    repeat: Infinity,
    ease: "easeInOut" as const,
    delay,
  });

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {/* Large brand blue blob - top left */}
      <motion.div
        className="absolute -left-16 -top-16 h-80 w-80 rounded-full bg-[rgba(36,87,214,0.08)] blur-3xl"
        animate={shouldReduceMotion ? {} : { y: [-8, 8, -8] }}
        transition={shouldReduceMotion ? {} : floatTransition(7)}
      />
      {/* Deep navy blob - bottom right */}
      <motion.div
        className="absolute -bottom-12 -right-12 h-64 w-64 rounded-full bg-[rgba(16,34,74,0.07)] blur-3xl"
        animate={shouldReduceMotion ? {} : { y: [6, -6, 6] }}
        transition={shouldReduceMotion ? {} : floatTransition(9, 1.2)}
      />
      {/* Accent shimmer - top right */}
      <motion.div
        className="absolute right-[10%] top-[5%] h-32 w-32 rounded-full bg-[rgba(120,150,255,0.14)] blur-2xl"
        animate={shouldReduceMotion ? {} : { opacity: [0.4, 0.8, 0.4] }}
        transition={shouldReduceMotion ? {} : floatTransition(4)}
      />
    </div>
  );
}
