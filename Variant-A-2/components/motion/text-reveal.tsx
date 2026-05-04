"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

type TextRevealProps = {
  children: string;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
  className?: string;
  delay?: number;
};

const motionTags = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  h4: motion.h4,
  p: motion.p,
  span: motion.span,
} as const;

export function TextReveal({
  children,
  as: Tag = "h1",
  className,
  delay = 0,
}: TextRevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });
  const words = children.split(" ");
  const MotionTag = motionTags[Tag];
  const hiddenState = shouldReduceMotion
    ? { opacity: 0 }
    : { y: "110%", opacity: 0 };
  const visibleState = { y: 0, opacity: 1 };

  return (
    <div ref={containerRef}>
      <MotionTag className={className}>
        {words.map((word, i) => (
          <span key={i} className="inline-block overflow-hidden align-bottom">
            <motion.span
              className="inline-block"
              initial={hiddenState}
              animate={isInView ? visibleState : hiddenState}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.52,
                delay: shouldReduceMotion ? 0 : delay + i * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {word}
              {i < words.length - 1 ? "\u00a0" : ""}
            </motion.span>
          </span>
        ))}
      </MotionTag>
    </div>
  );
}
