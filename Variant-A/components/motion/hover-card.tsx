"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type HoverCardProps = {
  children: ReactNode;
  className?: string;
};

export function HoverCard({ children, className }: HoverCardProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      className={className}
      whileHover={
        shouldReduceMotion
          ? undefined
          : {
              y: -4,
              boxShadow: "0 28px 55px rgba(15, 23, 42, 0.14)",
              borderColor: "rgba(36, 87, 214, 0.18)",
            }
      }
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      {children}
    </motion.article>
  );
}
