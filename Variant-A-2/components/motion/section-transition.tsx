"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import type { ReactNode } from "react";
import { useCallback, useEffect, useRef, useState } from "react";

type SectionTransitionProps = {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  mobileMode?: "lighter" | "off";
};

const desktopProfile = {
  minOpacity: 0.76,
  scaleFloor: 0.998,
  travel: 10,
  range: 0.82,
} as const;

const mobileProfile = {
  minOpacity: 0.84,
  scaleFloor: 0.999,
  travel: 6,
  range: 0.9,
} as const;

const springConfig = {
  stiffness: 180,
  damping: 28,
  mass: 0.22,
} as const;

export function SectionTransition({
  children,
  className,
  contentClassName,
  mobileMode = "lighter",
}: SectionTransitionProps) {
  const targetRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isCompactViewport, setIsCompactViewport] = useState(false);
  const [hasMeasured, setHasMeasured] = useState(false);

  const focusTarget = useMotionValue(1);
  const offsetTarget = useMotionValue(0);
  const focus = useSpring(focusTarget, springConfig);
  const offset = useSpring(offsetTarget, springConfig);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 1023px)");
    const syncViewportMode = () => setIsCompactViewport(mediaQuery.matches);

    syncViewportMode();
    mediaQuery.addEventListener("change", syncViewportMode);

    return () => mediaQuery.removeEventListener("change", syncViewportMode);
  }, []);

  const useMobileValues = mobileMode === "lighter" && isCompactViewport;
  const disableMotion =
    shouldReduceMotion || (mobileMode === "off" && isCompactViewport) || !hasMeasured;
  const profile = useMobileValues ? mobileProfile : desktopProfile;

  const opacity = useTransform(focus, [0, 1], [profile.minOpacity, 1]);
  const scale = useTransform(focus, [0, 1], [profile.scaleFloor, 1]);
  const y = useTransform(offset, [-1, 0, 1], [-profile.travel, 0, profile.travel]);

  const syncMotionState = useCallback(() => {
    const node = targetRef.current;

    if (!node) {
      return;
    }

    const rect = node.getBoundingClientRect();
    const viewportHeight = window.innerHeight || 1;

    // Drive focus by how much of the section is actually readable in the viewport.
    // This makes sections sharpen as soon as a meaningful part of them is visible,
    // instead of waiting for an arbitrary midpoint to cross the screen.
    const visibleHeight = Math.max(
      0,
      Math.min(rect.bottom, viewportHeight) - Math.max(rect.top, 0),
    );
    const readableHeight = Math.min(rect.height, viewportHeight * 0.9);
    const visibilityRatio =
      readableHeight > 0 ? Math.min(1, visibleHeight / readableHeight) : 0;
    const focusAmount = Math.max(
      0,
      Math.min(1, (visibilityRatio - 0.14) / 0.72),
    );

    // Keep a lighter directional lift based on section anchor vs viewport anchor.
    const viewportAnchor = viewportHeight * (useMobileValues ? 0.52 : 0.48);
    const sectionAnchorOffset = Math.min(rect.height * 0.5, viewportHeight * 0.38);
    const sectionAnchor = rect.top + sectionAnchorOffset;
    const distance = sectionAnchor - viewportAnchor;
    const normalizedOffset = Math.max(
      -1,
      Math.min(1, distance / (viewportHeight * profile.range)),
    );

    focusTarget.set(focusAmount);
    offsetTarget.set(normalizedOffset);
    setHasMeasured(true);
  }, [focusTarget, offsetTarget, profile.range, useMobileValues]);

  useEffect(() => {
    let frameId = 0;

    const scheduleSync = () => {
      cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(syncMotionState);
    };

    scheduleSync();
    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
    };
  }, [syncMotionState]);

  return (
    <div ref={targetRef} className={className}>
      {/* Shared section motion keeps the visible section crisp while nearby sections soften. */}
      <motion.div
        className={["section-transition-content", contentClassName]
          .filter(Boolean)
          .join(" ")}
        style={
          disableMotion
            ? {
                opacity: 1,
                y: 0,
                scale: 1,
                transformOrigin: "50% 38%",
                willChange: "auto",
              }
            : {
                opacity,
                y,
                scale,
                transformOrigin: "50% 38%",
              }
        }
      >
        {children}
      </motion.div>
    </div>
  );
}
