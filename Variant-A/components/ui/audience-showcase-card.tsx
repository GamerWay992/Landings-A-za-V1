import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

import type { AudienceCardId } from "@/content/site-copy";

import { HoverCard } from "@/components/motion/hover-card";

const agenciesAudienceImage = "/images/audience-agencies.webp";
const automationAudienceImage = "/images/audience-automation.webp";
const developersAudienceImage = "/images/audience-developers.webp";
const selfHostingAudienceImage = "/images/audience-selfhosting.webp";

type AudienceShowcaseCardProps = {
  audienceId: AudienceCardId;
  title: string;
  description: string;
  capabilities: readonly string[];
  mediaSlot: ReactNode;
  mediaMeta?: string;
};

type AudienceMediaStageProps = {
  audienceId: AudienceCardId;
  children: ReactNode;
  mediaMeta?: string;
};

type AudiencePlaceholderChromeProps = {
  audienceId: AudienceCardId;
};

export function AudienceShowcaseCard({
  audienceId,
  title,
  description,
  capabilities,
  mediaSlot,
  mediaMeta,
}: AudienceShowcaseCardProps) {
  return (
    <HoverCard className="card h-full overflow-hidden p-5 sm:p-6">
      {/* Keep the card vertical so the visual stage leads the scan pattern,
          then the headline and capabilities read in a clear top-down flow. */}
      <div className="flex h-full flex-col gap-5 sm:gap-6">
        <AudienceMediaStage audienceId={audienceId} mediaMeta={mediaMeta}>
          {mediaSlot}
        </AudienceMediaStage>

        <div>
          <h3 className="text-balance text-[1.6rem] font-semibold leading-[1.08] sm:text-[2rem]">
            {title}
          </h3>
          <p className="copy-muted mt-4 max-w-[31rem] text-[0.98rem] leading-7">
            {description}
          </p>
        </div>

        <ul className="grid gap-2.5">
          {capabilities.map((capability, index) => (
            <li
              key={capability}
              className="flex items-start gap-3 py-2.5"
            >
              <div className="relative mt-1 flex h-4 w-4 shrink-0 items-center justify-center">
                <span
                  className="absolute inset-0 rounded-full bg-[rgba(24,197,113,0.14)]"
                  aria-hidden="true"
                />
                <span
                  className="server-status-indicator"
                  style={
                    {
                      "--server-indicator-delay": `${index * 0.34}s`,
                    } as CSSProperties
                  }
                  aria-hidden="true"
                />
              </div>
              <span className="copy-muted text-sm leading-6 sm:text-[0.96rem]">
                {capability}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </HoverCard>
  );
}

function AudienceMediaStage({
  audienceId,
  children,
  mediaMeta,
}: AudienceMediaStageProps) {
  return (
    <div className="relative overflow-hidden rounded-[24px] border border-[rgba(148,163,184,0.16)] bg-[linear-gradient(180deg,rgba(8,12,20,0.98),rgba(12,18,31,0.95))] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(36,87,214,0.08),transparent_48%)]" />

      {mediaMeta ? (
        <div className="absolute right-4 top-4 rounded-full border border-[rgba(148,163,184,0.14)] bg-[rgba(9,13,21,0.88)] px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-[color:var(--ink-soft)]">
          {mediaMeta}
        </div>
      ) : null}

      {/* This stage is the future handoff point for audience-specific artwork,
          video, transparent renders, or other media assets. */}
      <div className="relative flex aspect-[16/10] items-center justify-center p-6 sm:p-7">
        <div className="relative z-10 flex h-full w-full items-center justify-center">
          {children}
        </div>
      </div>

      <div className={mediaGlowByAudience[audienceId]} />
    </div>
  );
}

export function AudiencePlaceholderChrome({
  audienceId,
}: AudiencePlaceholderChromeProps) {
  switch (audienceId) {
    case "developers":
      return (
        <div className="relative h-full w-full overflow-hidden rounded-[18px] border border-[rgba(148,163,184,0.12)] shadow-[0_20px_42px_rgba(0,0,0,0.26)]">
          <Image
            src={developersAudienceImage}
            alt=""
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 24vw, 100vw"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,12,20,0.04),rgba(8,12,20,0.18))]" />
        </div>
      );
    case "agencies":
      return (
        <div className="relative h-full w-full overflow-hidden rounded-[18px] border border-[rgba(148,163,184,0.12)] shadow-[0_20px_42px_rgba(0,0,0,0.26)]">
          <Image
            src={agenciesAudienceImage}
            alt=""
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 24vw, 100vw"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,12,20,0.03),rgba(8,12,20,0.16))]" />
        </div>
      );
    case "automation":
      return (
        <div className="relative h-full w-full overflow-hidden rounded-[18px] border border-[rgba(148,163,184,0.12)] shadow-[0_20px_42px_rgba(0,0,0,0.26)]">
          <Image
            src={automationAudienceImage}
            alt=""
            fill
            className="object-contain p-1 sm:p-2"
            sizes="(min-width: 1024px) 24vw, 100vw"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,12,20,0.04),rgba(8,12,20,0.18))]" />
        </div>
      );
    case "self-hosting":
      return (
        <div className="relative h-full w-full overflow-hidden rounded-[18px] border border-[rgba(148,163,184,0.12)] shadow-[0_20px_42px_rgba(0,0,0,0.26)]">
          <Image
            src={selfHostingAudienceImage}
            alt=""
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 24vw, 100vw"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,12,20,0.03),rgba(8,12,20,0.14))]" />
        </div>
      );
  }
}

const mediaGlowByAudience: Record<AudienceCardId, string> = {
  developers:
    "pointer-events-none absolute inset-x-[25%] bottom-[8%] h-[20%] rounded-full bg-[radial-gradient(circle,rgba(36,87,214,0.08),transparent_72%)] blur-2xl",
  agencies:
    "pointer-events-none absolute inset-x-[27%] bottom-[10%] h-[18%] rounded-full bg-[radial-gradient(circle,rgba(36,87,214,0.06),transparent_72%)] blur-2xl",
  automation:
    "pointer-events-none absolute inset-x-[27%] bottom-[10%] h-[18%] rounded-full bg-[radial-gradient(circle,rgba(36,87,214,0.07),transparent_72%)] blur-2xl",
  "self-hosting":
    "pointer-events-none absolute inset-x-[27%] bottom-[10%] h-[18%] rounded-full bg-[radial-gradient(circle,rgba(36,87,214,0.06),transparent_72%)] blur-2xl",
};
