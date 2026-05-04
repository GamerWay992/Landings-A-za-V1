"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type StaggerChildrenProps = {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
  animated?: boolean;
};

const hiddenVariant = { opacity: 0 };
const visibleVariant = { opacity: 1 };

export function StaggerChildren({
  children,
  className,
  stagger = 0.07,
  delayChildren = 0.05,
  animated = true,
}: StaggerChildrenProps) {
  const shouldReduceMotion = useReducedMotion();

  if (!animated) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: hiddenVariant,
        visible: {
          ...visibleVariant,
          transition: {
            staggerChildren: shouldReduceMotion ? 0 : stagger,
            delayChildren: shouldReduceMotion ? 0 : delayChildren,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
