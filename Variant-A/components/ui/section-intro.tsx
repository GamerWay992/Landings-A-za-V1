"use client";

import { FadeIn } from "@/components/motion/fade-in";
import { TextReveal } from "@/components/motion/text-reveal";

export const sectionHeadingClassName =
  "mt-4 text-[2.25rem] font-semibold leading-[1.06] tracking-[-0.03em] text-balance sm:text-[2.75rem]";

type SectionIntroProps = {
  heading: string;
  subheading?: string;
  align?: "left" | "center";
  eyebrow?: string;
};

export function SectionIntro({
  heading,
  subheading,
  align = "center",
  eyebrow,
}: SectionIntroProps) {
  const alignment =
    align === "center" ? "mx-auto text-center" : "";

  return (
    <div className={["max-w-3xl", alignment].filter(Boolean).join(" ")}>
      {eyebrow ? (
        <FadeIn>
          <span className="eyebrow">{eyebrow}</span>
        </FadeIn>
      ) : null}

      <TextReveal
        as="h2"
        className={sectionHeadingClassName}
        delay={0.05}
      >
        {heading}
      </TextReveal>

      {subheading ? (
        <FadeIn delay={0.14}>
          <p className="copy-muted mt-4 text-base leading-7 sm:text-lg">
            {subheading}
          </p>
        </FadeIn>
      ) : null}
    </div>
  );
}
