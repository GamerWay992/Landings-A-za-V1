"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { useState } from "react";

export function ScrollToTopButton() {
  const { scrollY } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setVisible(latest > 520);
  });

  function handleClick() {
    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  }

  return (
    <motion.button
      type="button"
      aria-label="Go to top"
      onClick={handleClick}
      initial={false}
      animate={{
        opacity: visible ? 1 : 0,
        y: visible ? 0 : 18,
        scale: visible ? 1 : 0.94,
      }}
      transition={{
        duration: 0.26,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={
        shouldReduceMotion || !visible
          ? undefined
          : {
              y: -4,
              scale: 1.04,
              boxShadow: "0 26px 48px rgba(15, 23, 42, 0.18)",
            }
      }
      whileTap={
        shouldReduceMotion || !visible
          ? undefined
          : {
              scale: 0.96,
            }
      }
      className={[
        "button-secondary fixed bottom-5 right-5 z-40 h-12 w-12 overflow-hidden p-0 shadow-[var(--shadow-soft)] backdrop-blur-md sm:bottom-7 sm:right-7",
        visible ? "pointer-events-auto" : "pointer-events-none",
      ].join(" ")}
    >
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full border border-[rgba(36,87,214,0.22)]"
        animate={
          visible && !shouldReduceMotion
            ? {
                opacity: [0.34, 0.06, 0.34],
                scale: [1, 1.14, 1],
              }
            : {
                opacity: 0,
                scale: 1,
              }
        }
        transition={{
          duration: 2.2,
          repeat: Infinity,
          ease: [0.16, 1, 0.3, 1],
        }}
      />

      <motion.span
        className="relative z-10 flex h-full w-full items-center justify-center"
        animate={
          visible && !shouldReduceMotion
            ? {
                y: [0, -1.75, 0],
              }
            : {
                y: 0,
              }
        }
        transition={{
          duration: 1.7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <svg
          className="h-5 w-5"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <path d="M10 15V5" />
          <path d="m5.5 9.5 4.5-4.5 4.5 4.5" />
        </svg>
      </motion.span>
    </motion.button>
  );
}
