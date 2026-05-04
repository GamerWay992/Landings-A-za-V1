"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";

import {
  landingPageCopy,
  type TemplateLogoId,
} from "@/content/site-copy";
import { useLanguage } from "@/lib/language-context";

import { CountUp } from "@/components/motion/count-up";
import { FadeIn } from "@/components/motion/fade-in";
import { HoverCard } from "@/components/motion/hover-card";
import { SectionTransition } from "@/components/motion/section-transition";
import { StaggerChildren } from "@/components/motion/stagger-children";
import { TextReveal } from "@/components/motion/text-reveal";
import {
  AudiencePlaceholderChrome,
  AudienceShowcaseCard,
} from "@/components/ui/audience-showcase-card";
import { ButtonLink } from "@/components/ui/button";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { FunnelLink } from "@/components/ui/funnel-link";
import {
  SectionIntro,
} from "@/components/ui/section-intro";
import { ShowcaseFrame } from "@/components/ui/showcase-frame";

const pricingHardwareImage = "/images/pricing-hardware.webp";
const whyChooseUsHardwareImage = "/images/why-hardware.webp";
const whyChooseUsBillingImage = "/images/why-billing.webp";
const whyChooseUsDeployImage = "/images/why-deploy.webp";
const whyChooseUsDdosImage = "/images/why-ddos.webp";
const whyChooseUsSupportImage = "/images/why-support.webp";

type LandingPageProps = {
  funnelHref: string;
};

const whyChooseUsStageMedia = [
  {
    src: whyChooseUsHardwareImage,
    alt: "AÉZA hardware performance artwork",
  },
  {
    src: whyChooseUsBillingImage,
    alt: "AÉZA hourly billing artwork",
  },
  {
    src: whyChooseUsDeployImage,
    alt: "AÉZA rapid deployment artwork",
  },
  {
    src: whyChooseUsDdosImage,
    alt: "AÉZA DDoS protection artwork",
  },
  {
    src: whyChooseUsSupportImage,
    alt: "AÉZA support and operations artwork",
  },
] as const;

// Карта 3D-ассетов по аудиториям.
// Если команде дадут новые модели, их удобнее менять здесь, а не искать по JSX ниже.
type TemplateGroupConfig = {
  title: string;
  icon: ReactNode;
  items: Array<{
    name: string;
    logo: TemplateLogoId;
  }>;
};

const templateGroupConfigs: TemplateGroupConfig[] = [
  {
    title: landingPageCopy.oneClickInstalls.groups[0].title,
    icon: <SvgTemplateHostingIcon />,
    items: [
      { name: "1C-Битрикс\n1C-Bitrix", logo: "bitrix" },
      { name: "HestiaCP", logo: "hestiacp" },
      { name: "FastPanel", logo: "fastpanel" },
      { name: "ispmanager", logo: "ispmanager" },
      { name: "TinyCP", logo: "tinycp" },
      { name: "LAMP", logo: "lamp" },
      { name: "LEMP", logo: "lemp" },
    ],
  },
  {
    title: landingPageCopy.oneClickInstalls.groups[1].title,
    icon: <SvgTemplateDevelopmentIcon />,
    items: [
      { name: "Docker", logo: "docker" },
      { name: "Node.js LTS", logo: "node" },
      { name: "Django", logo: "django" },
      { name: "Bun", logo: "bun" },
      { name: "Java", logo: "java" },
      { name: "Tomcat", logo: "tomcat" },
      { name: "k3s", logo: "k3s" },
    ],
  },
  {
    title: landingPageCopy.oneClickInstalls.groups[2].title,
    icon: <SvgTemplateInfrastructureIcon />,
    items: [
      { name: "Prometheus + Grafana", logo: "prometheus" },
      { name: "Ansible + Semaphore", logo: "ansible" },
      { name: "Uptime Kuma", logo: "uptime-kuma" },
      { name: "MinIO", logo: "minio" },
      { name: "Pi-hole", logo: "pihole" },
      { name: "n8n", logo: "n8n" },
    ],
  },
  {
    title: landingPageCopy.oneClickInstalls.groups[3].title,
    icon: <SvgTemplateNetworkIcon />,
    items: [
      { name: "Asterisk", logo: "asterisk" },
      { name: "Teamspeak", logo: "teamspeak" },
      { name: "Mailcow", logo: "mailcow" },
      { name: "Nextcloud", logo: "nextcloud" },
      { name: "Pterodactyl", logo: "pterodactyl" },
      { name: "steamcmd", logo: "steamcmd" },
      { name: "TorrServer", logo: "torrserver" },
      { name: "Keitaro.io", logo: "keitaro" },
      { name: "OpenClaw", logo: "openclaw" },
      { name: "Hikka Userbot", logo: "hikka" },
      { name: "TeleMT", logo: "telemt" },
    ],
  },
];

export function LandingPage({ funnelHref }: LandingPageProps) {
  return (
    <main className="overflow-x-clip">
      {/* Порядок секций фиксирован бизнес-логикой воронки.
          Если менять порядок, нужно проверить и аналитику, и narrative страницы. */}
      <HeroSection funnelHref={funnelHref} />
      <WhoItsForSection />
      <WhyChooseUsSection />
      <PricingSection funnelHref={funnelHref} />
      <OneClickInstallsSection />
      <LocationsAndOsSection />
      <HowItWorksSection />
      <ReviewsSection />
      <FinalCtaSection funnelHref={funnelHref} />
      <FaqSection />
    </main>
  );
}

function HeroSection({ funnelHref }: LandingPageProps) {
  const { t } = useLanguage();
  return (
    <section className="section-wrap relative">
      {/* Декоративный фон героя. Здесь не должно быть бизнес-логики. */}
      <div className="hero-grid-bg pointer-events-none absolute inset-0" aria-hidden />

      <div className="shell relative">
        <SectionTransition contentClassName="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div className="max-w-2xl">
            <FadeIn>
              <Image
                src="/logo/aeza-new-logo.webp"
                alt="AÉZA"
                width={1264}
                height={298}
                priority
                className="h-8 w-auto sm:h-9"
              />
            </FadeIn>

            <TextReveal
              as="h1"
              className="mt-6 text-4xl font-semibold leading-tight sm:text-5xl lg:text-[3.8rem]"
              delay={0.1}
            >
              {t(landingPageCopy.hero.heading)}
            </TextReveal>

            <FadeIn delay={0.38}>
              <p className="copy-muted mt-6 max-w-xl text-lg leading-8">
                {t(landingPageCopy.hero.subheading)}
              </p>
            </FadeIn>

            <FadeIn delay={0.46}>
              <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                {/* Главный CTA landing page.
                    Для Variant A он обязан вести в тестовый funnel, а не сразу во внешний checkout. */}
                <FunnelLink href={funnelHref} className="button-primary button-primary-shimmer">
                  {t(landingPageCopy.hero.cta)}
                </FunnelLink>
              </div>
              <p className="copy-soft mt-4 text-sm leading-6">
                {t(landingPageCopy.hero.supportingLine)}
              </p>
            </FadeIn>

            {/* Стат-блок визуальный. Если сюда придут реальные метрики,
                лучше подключать их из отдельного источника, не смешивая с marketing copy. */}
            <FadeIn delay={0.54}>
              <dl className="mt-8 flex flex-wrap gap-6 border-t border-[color:var(--line)] pt-6">
                <div className="flex flex-col gap-1">
                  <dt className="copy-soft text-xs font-medium uppercase tracking-wider">{t("Скорость\nSpeed")}</dt>
                  <dd className="font-mono text-2xl font-semibold text-[color:var(--brand)]">
                    <CountUp to={25} suffix=" Gbps" />
                  </dd>
                </div>
                <div className="flex flex-col gap-1">
                  <dt className="copy-soft text-xs font-medium uppercase tracking-wider">{t("Локации\nLocations")}</dt>
                  <dd className="font-mono text-2xl font-semibold text-[color:var(--brand)]">
                    <CountUp to={10} suffix="+" />
                  </dd>
                </div>
                <div className="flex flex-col gap-1">
                  <dt className="copy-soft text-xs font-medium uppercase tracking-wider">{t("Шаблоны\nTemplates")}</dt>
                  <dd className="font-mono text-2xl font-semibold text-[color:var(--brand)]">
                    <CountUp to={30} suffix="+" />
                  </dd>
                </div>
                <div className="flex flex-col gap-1">
                  <dt className="copy-soft text-xs font-medium uppercase tracking-wider">{t("От\nFrom")}</dt>
                  <dd className="font-mono text-2xl font-semibold text-[color:var(--brand)]">
                    €0.02<span className="text-base">/hr</span>
                  </dd>
                </div>
              </dl>
            </FadeIn>
          </div>

          <FadeIn delay={0.12}>
            {/* Главная hero-сцена со слотами под 3D и технические chips. */}
            <ShowcaseFrame chips={landingPageCopy.hero.showcaseChips} />
          </FadeIn>
        </SectionTransition>
      </div>
    </section>
  );
}

function WhoItsForSection() {
  const { t } = useLanguage();
  return (
    <section className="section-wrap section-divider">
      <div className="shell">
        <SectionTransition>
          <SectionIntro
            heading={t(landingPageCopy.whoItsFor.heading)}
            subheading={t(landingPageCopy.whoItsFor.subheading)}
          />

          <StaggerChildren animated={false} className="mt-8 grid gap-4 lg:grid-cols-2">
            {landingPageCopy.whoItsFor.cards.map((card) => (
              /*
                MediaSlot и конфиги моделей вынесены наружу специально:
                это упрощает замену artwork/video без переписывания самой карточки аудитории.
              */
              <AudienceShowcaseCard
                key={card.id}
                audienceId={card.id}
                title={t(card.title)}
                description={t(card.description)}
                capabilities={card.bullets.map(t)}
                mediaSlot={<AudiencePlaceholderChrome audienceId={card.id} />}
              />
            ))}
          </StaggerChildren>
        </SectionTransition>
      </div>
    </section>
  );
}

function WhyChooseUsSection() {
  const { t } = useLanguage();
  const blocks = landingPageCopy.whyChooseUs.blocks;
  return (
    <section className="section-wrap section-divider">
      <div className="shell">
        <SectionTransition>
          <div className="relative z-10 pb-2">
            <SectionIntro heading={t(landingPageCopy.whyChooseUs.heading)} />
          </div>

          <StaggerChildren animated={false} className="mt-12 grid gap-4 lg:grid-cols-2">
            {blocks.map((block, index) => (
              <WhyChooseUsCard
                key={block.title}
                title={t(block.title)}
                body={t(block.body)}
                supporting={block.supporting ? t(block.supporting) : undefined}
                stageImage={whyChooseUsStageMedia[index].src}
                stageAlt={whyChooseUsStageMedia[index].alt}
              />
            ))}
          </StaggerChildren>
        </SectionTransition>
      </div>
    </section>
  );
}

type WhyChooseUsCardProps = {
  title: string;
  body: string;
  supporting?: string;
  stageImage: (typeof whyChooseUsStageMedia)[number]["src"];
  stageAlt: string;
  mediaVariant?: "default" | "support";
  isWide?: boolean;
  className?: string;
};

function WhyChooseUsCard({
  title,
  body,
  supporting,
  stageImage,
  stageAlt,
  mediaVariant = "default",
  isWide = false,
  className,
}: WhyChooseUsCardProps) {
  const isSupportCard = mediaVariant === "support";

  return (
    <HoverCard className={["card h-full overflow-hidden p-0", className].filter(Boolean).join(" ")}>
      <div
        className={[
          "relative h-full",
          isSupportCard
            ? "flex flex-col gap-4 p-4 sm:p-5 lg:grid lg:grid-cols-[12rem_minmax(0,1fr)] lg:items-center lg:gap-5"
            : "flex flex-col p-4 sm:p-5",
        ].join(" ")}
      >
        <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(36,87,214,0.3),transparent)]" />
        <WhyChooseUsMediaStage
          image={stageImage}
          alt={stageAlt}
          variant={mediaVariant}
          className={isSupportCard ? "mx-auto w-full max-w-[15rem] lg:mx-0 lg:max-w-[12rem]" : undefined}
        />

        <div className={["min-w-0 flex-1", isSupportCard ? "" : "mt-4"].join(" ")}>
          <h3
            className={[
              "text-[1.18rem] font-semibold leading-[1.12] sm:text-[1.35rem]",
              isWide ? "max-w-none" : "max-w-[20rem]",
            ].join(" ")}
          >
            {title}
          </h3>
          <p className="copy-muted mt-2.5 max-w-[42rem] text-[0.95rem] leading-6">
            {body}
          </p>
        </div>

        {supporting ? (
          <div className="mt-auto pt-4">
            <div className="border-t border-[color:var(--line)] pt-4">
              <div className="flex items-start">
                <p className="text-[0.84rem] font-medium leading-5 text-[color:var(--ink)] sm:text-[0.95rem]">
                  {supporting}
                </p>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </HoverCard>
  );
}

function WhyChooseUsMediaStage({
  image,
  alt,
  variant = "default",
  className,
}: {
  image: (typeof whyChooseUsStageMedia)[number]["src"];
  alt: string;
  variant?: "default" | "support";
  className?: string;
}) {
  return (
    <div
      className={[
        "relative overflow-hidden rounded-[24px] border border-[rgba(148,163,184,0.14)] bg-[linear-gradient(180deg,rgba(10,15,25,0.96),rgba(15,24,39,0.92))]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(36,87,214,0.12),transparent_48%)]" />
      <div className="absolute inset-x-[10%] top-[14%] h-px bg-[linear-gradient(90deg,transparent,rgba(148,163,184,0.14),transparent)]" />
      <div className="absolute inset-x-[10%] bottom-[14%] h-px bg-[linear-gradient(90deg,transparent,rgba(148,163,184,0.1),transparent)]" />

      {/* Future image / 3D handoff zone for each benefit card. */}
      <div
        className={[
          "relative flex items-center justify-center",
          variant === "support" ? "aspect-[16/10] p-2.5 sm:p-3" : "aspect-[16/9] p-3 sm:p-4",
        ].join(" ")}
      >
        <div className="relative z-10 h-full w-full overflow-hidden rounded-[22px] border border-[rgba(109,152,255,0.16)] bg-[rgba(8,12,20,0.84)] shadow-[0_18px_36px_rgba(0,0,0,0.28)]">
          <Image
            src={image}
            alt={alt}
            fill
            className="object-contain p-1.5 sm:p-2"
            sizes={variant === "support" ? "(min-width: 1024px) 12rem, 60vw" : "(min-width: 1024px) 32vw, 100vw"}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,12,20,0.04),rgba(8,12,20,0.22))]" />
        </div>
      </div>
    </div>
  );
}

function PricingSection({ funnelHref }: LandingPageProps) {
  const { t } = useLanguage();
  return (
    <section className="section-wrap section-divider">
      <div className="shell">
        <SectionTransition>
          <div className="panel-featured relative overflow-hidden p-0">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(36,87,214,0.14),transparent_34%)]" />
            <div className="absolute inset-y-0 left-[44%] hidden w-px bg-[linear-gradient(180deg,transparent,rgba(16,24,38,0.08),transparent)] lg:block" />

            <div className="grid gap-0 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="relative flex flex-col items-center p-8 text-center sm:p-10">
                <PricingHardwareStage />

                <div className="mt-6 mx-auto max-w-lg">
                  <SectionIntro heading={t(landingPageCopy.pricing.heading)} />
                </div>
              </div>

              <div className="relative p-8 pt-0 sm:p-10 lg:pt-10">
                <div className="rounded-[28px] border border-[rgba(148,163,184,0.14)] bg-[linear-gradient(180deg,rgba(10,15,25,0.96),rgba(16,24,39,0.92))] p-6 shadow-[0_24px_44px_rgba(0,0,0,0.34)] sm:p-7">
                  <p className="text-[1.9rem] font-semibold leading-[1.08] sm:text-[2.35rem]">
                    {t("AMD Ryzen 9 9950X · NVMe · 25 Гбит/с - от €0,02/час или €4,94/месяц\nAMD Ryzen 9 9950X · NVMe · 25 Gbps - from €0.02/hour or €4.94/month")}
                  </p>
                  <p className="copy-muted mt-5 max-w-2xl text-base leading-7">
                    {t(landingPageCopy.pricing.supporting)}
                  </p>

                  <div className="mt-7 border-t border-[color:var(--line)] pt-6">
                    <ButtonLink
                      href={funnelHref}
                      variant="primary"
                      className="w-full gap-3 whitespace-normal px-5 py-4 text-left text-sm leading-6 sm:w-auto sm:max-w-xl sm:items-center sm:text-base"
                    >
                      <span>{t(landingPageCopy.pricing.trustLink)}</span>
                      <SvgArrowRight />
                    </ButtonLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SectionTransition>
      </div>
    </section>
  );
}

function PricingHardwareStage() {
  return (
    <div className="relative w-full max-w-[57.6rem] overflow-hidden rounded-[24px] border border-[rgba(148,163,184,0.14)] bg-[linear-gradient(180deg,rgba(10,15,25,0.96),rgba(15,24,39,0.92))] shadow-[0_24px_44px_rgba(0,0,0,0.34)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(36,87,214,0.14),transparent_48%)]" />

      <div className="relative flex aspect-[16/10] items-center justify-center p-2 sm:p-3">
        <div className="relative z-10 h-full w-full overflow-hidden rounded-[22px] border border-[rgba(109,152,255,0.16)] bg-[rgba(8,12,20,0.84)] shadow-[0_18px_36px_rgba(0,0,0,0.28)]">
          <Image
            src={pricingHardwareImage}
            alt="AMD Ryzen 9 9950X pricing showcase"
            fill
            className="object-contain"
            sizes="(min-width: 1280px) 48vw, (min-width: 1024px) 44vw, 100vw"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,12,20,0.04),rgba(8,12,20,0.18))]" />
        </div>
      </div>
    </div>
  );
}

function SvgArrowRight() {
  return (
    <svg
      className="h-4 w-4 shrink-0"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
    >
      <path d="M3 8h10" />
      <path d="m9 4 4 4-4 4" />
    </svg>
  );
}

function HowItWorksStepCard({
  title,
  body,
  icon,
}: {
  title: string;
  body: string;
  icon: ReactNode;
}) {
  return (
    <HoverCard className="card h-full overflow-hidden p-0">
      <div className="relative h-full p-6 sm:p-7">
        <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(61,123,255,0.3),transparent)]" />

        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[20px] border border-[rgba(109,152,255,0.22)] bg-[radial-gradient(circle,rgba(36,87,214,0.18),rgba(11,17,28,0.08)_72%)] shadow-[0_18px_34px_rgba(0,0,0,0.26)]">
            {icon}
          </div>

          <div className="min-w-0">
            <p className="technical-pill">{title}</p>
          </div>
        </div>

        <p className="copy-muted mt-6 text-base leading-8 sm:text-[1.05rem]">{body}</p>
      </div>
    </HoverCard>
  );
}

function HowItWorksConnector() {
  return (
    <>
      <div className="flex items-center justify-center py-1 lg:hidden">
        <div className="flex flex-col items-center gap-2">
          <div className="h-10 w-px bg-[linear-gradient(180deg,rgba(61,123,255,0.08),rgba(61,123,255,0.34),rgba(61,123,255,0.08))]" />
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(109,152,255,0.18)] bg-[linear-gradient(180deg,rgba(11,17,28,0.98),rgba(16,24,39,0.92))] shadow-[0_18px_34px_rgba(0,0,0,0.28)]">
            <SvgArrowDown />
          </div>
          <div className="h-10 w-px bg-[linear-gradient(180deg,rgba(61,123,255,0.08),rgba(61,123,255,0.28),transparent)]" />
        </div>
      </div>

      <div className="hidden items-center justify-center lg:flex">
        <div className="flex w-full items-center gap-3">
          <div className="h-px flex-1 bg-[linear-gradient(90deg,rgba(61,123,255,0.12),rgba(61,123,255,0.32))]" />
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(109,152,255,0.18)] bg-[linear-gradient(180deg,rgba(11,17,28,0.98),rgba(16,24,39,0.92))] shadow-[0_18px_34px_rgba(0,0,0,0.28)]">
            <SvgArrowRightFlow />
          </div>
          <div className="h-px flex-1 bg-[linear-gradient(90deg,rgba(61,123,255,0.32),rgba(61,123,255,0.12))]" />
        </div>
      </div>
    </>
  );
}

function SvgArrowRightFlow() {
  return (
    <svg
      className="h-4 w-4 text-[color:var(--brand)]"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="M2.5 8h10.5" />
      <path d="m9 4.5 4 3.5-4 3.5" />
    </svg>
  );
}

function SvgArrowDown() {
  return (
    <svg
      className="h-4 w-4 text-[color:var(--brand)]"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="M8 2.5v10.5" />
      <path d="m11.5 9-3.5 4-3.5-4" />
    </svg>
  );
}

function SvgTerminalStepIcon() {
  return (
    <svg
      className="h-7 w-7 text-[color:var(--brand)]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
    >
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
      <path d="m8.2 10 2.2 2.1-2.2 2.1" />
      <path d="M13 14.1h3.8" />
    </svg>
  );
}

function SvgDeployStepIcon() {
  return (
    <svg
      className="h-7 w-7 text-[color:var(--brand)]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
    >
      <path d="M12 3.5 5 7v5.8c0 4.3 2.7 6.9 7 8.7 4.3-1.8 7-4.4 7-8.7V7l-7-3.5Z" />
      <path d="M9 12.3 11 14.3l4-4.3" />
    </svg>
  );
}

function OneClickInstallsSection() {
  const { t } = useLanguage();
  const [activeGroupIndex, setActiveGroupIndex] = useState(0);
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});
  const activeGroup = templateGroupConfigs[activeGroupIndex];
  const isExpanded = expandedGroups[activeGroup.title] ?? false;
  const visibleItems = isExpanded ? activeGroup.items : activeGroup.items.slice(0, 6);

  return (
    <section className="section-wrap section-divider">
      <div className="shell">
        <SectionTransition>
          <SectionIntro
            heading={t(landingPageCopy.oneClickInstalls.heading)}
            subheading={t(landingPageCopy.oneClickInstalls.subheading)}
          />

          <div className="mt-10 grid gap-5">
            <div className="grid gap-3 lg:grid-cols-2 xl:grid-cols-4">
              {templateGroupConfigs.map((group, index) => {
                const active = index === activeGroupIndex;

                return (
                  <button
                    key={group.title}
                    type="button"
                    onClick={() => setActiveGroupIndex(index)}
                    className={[
                      "group relative overflow-hidden rounded-[22px] border px-5 py-4 text-left transition duration-200",
                      active
                        ? "border-[rgba(109,152,255,0.34)] bg-[linear-gradient(180deg,rgba(10,15,25,0.98),rgba(16,24,39,0.94))] shadow-[0_20px_36px_rgba(0,0,0,0.24)]"
                        : "border-[rgba(148,163,184,0.12)] bg-[linear-gradient(180deg,rgba(9,14,24,0.82),rgba(13,20,33,0.78))]",
                    ].join(" ")}
                  >
                    <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(61,123,255,0.28),transparent)]" />
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px] border border-[rgba(109,152,255,0.18)] bg-[linear-gradient(180deg,rgba(11,17,28,0.96),rgba(16,24,39,0.9))] text-[color:var(--brand)] shadow-[0_16px_28px_rgba(0,0,0,0.22)]">
                        {group.icon}
                      </div>
                      <div>
                        <p className="text-[0.98rem] font-medium leading-6 text-[color:var(--ink)]">
                          {t(group.title)}
                        </p>
                        <p className="copy-soft mt-1 text-xs leading-5">
                          {group.items.length} {t("шаблонов\ntemplates")}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <HoverCard className="card h-full overflow-hidden p-0">
              <div className="relative h-full p-6 sm:p-7">
                <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(61,123,255,0.3),transparent)]" />

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="technical-pill">{t(activeGroup.title)}</p>
                    <p className="copy-muted mt-5 max-w-xl text-base leading-7">
                      {t("Выбери шаблон, разверни сервер и начни работу.\nSelect a template, deploy your server, and start working.")}
                    </p>
                  </div>

                  <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-[20px] border border-[rgba(109,152,255,0.16)] bg-[linear-gradient(180deg,rgba(11,17,28,0.96),rgba(16,24,39,0.9))] text-[color:var(--brand)] shadow-[0_18px_34px_rgba(0,0,0,0.24)] sm:flex">
                    {activeGroup.icon}
                  </div>
                </div>

                {/* Template tiles stay progressive so the section stays scannable even in the largest category. */}
                <div className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {visibleItems.map((item) => (
                    <TemplateTile key={`${activeGroup.title}-${item.name}`} item={item} />
                  ))}
                </div>

                {activeGroup.items.length > 6 ? (
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    {!isExpanded ? (
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedGroups((current) => ({
                            ...current,
                            [activeGroup.title]: true,
                          }))
                        }
                        className="button-secondary px-5 py-3 text-sm sm:text-base"
                      >
                        {t("Показать все\nSee All")}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedGroups((current) => ({
                            ...current,
                            [activeGroup.title]: false,
                          }))
                        }
                        className="button-secondary px-5 py-3 text-sm sm:text-base"
                      >
                        {t("Скрыть\nHide")}
                      </button>
                    )}
                  </div>
                ) : null}
              </div>
            </HoverCard>
          </div>

          <p className="copy-muted mt-6 text-base leading-7">
            {t(landingPageCopy.oneClickInstalls.supportingLine)}
          </p>
        </SectionTransition>
      </div>
    </section>
  );
}

function TemplateTile({
  item,
}: {
  item: {
    name: string;
    logo: TemplateLogoId;
  };
}) {
  const { t } = useLanguage();
  return (
    <div className="rounded-[20px] border border-[rgba(148,163,184,0.12)] bg-[linear-gradient(180deg,rgba(10,15,25,0.88),rgba(16,24,39,0.82))] px-4 py-4 shadow-[0_18px_34px_rgba(0,0,0,0.18)]">
      <div className="flex items-start gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px] border border-[rgba(109,152,255,0.16)] bg-[linear-gradient(180deg,rgba(11,17,28,0.96),rgba(16,24,39,0.9))]">
          <TemplateLogoMark logo={item.logo} />
        </div>

        <div className="min-w-0">
          <p className="text-[0.98rem] font-medium leading-6 text-[color:var(--ink)]">
            {t(item.name)}
          </p>
        </div>
      </div>
    </div>
  );
}

function TemplateLogoMark({ logo }: { logo: TemplateLogoId }) {
  const templateLogoMeta: Record<
    TemplateLogoId,
    { label: string; color: string }
  > = {
    bitrix: { label: "1C", color: "#3D7BFF" },
    hestiacp: { label: "HC", color: "#FF7A59" },
    fastpanel: { label: "FP", color: "#22C55E" },
    ispmanager: { label: "IS", color: "#A855F7" },
    tinycp: { label: "TC", color: "#14B8A6" },
    lamp: { label: "LA", color: "#F59E0B" },
    lemp: { label: "LE", color: "#10B981" },
    docker: { label: "DK", color: "#2496ED" },
    node: { label: "N", color: "#8CC84B" },
    django: { label: "DJ", color: "#22C55E" },
    bun: { label: "B", color: "#FCD34D" },
    java: { label: "JV", color: "#F97316" },
    tomcat: { label: "TC", color: "#D97706" },
    k3s: { label: "K3", color: "#60A5FA" },
    prometheus: { label: "PG", color: "#F97316" },
    grafana: { label: "GF", color: "#FB923C" },
    ansible: { label: "AS", color: "#EF4444" },
    semaphore: { label: "SM", color: "#22C55E" },
    "uptime-kuma": { label: "UK", color: "#22C55E" },
    minio: { label: "MI", color: "#EF4444" },
    pihole: { label: "π", color: "#A78BFA" },
    n8n: { label: "n8", color: "#F97316" },
    asterisk: { label: "*", color: "#60A5FA" },
    teamspeak: { label: "TS", color: "#3B82F6" },
    mailcow: { label: "MC", color: "#22C55E" },
    nextcloud: { label: "NC", color: "#60A5FA" },
    pterodactyl: { label: "PT", color: "#22C55E" },
    steamcmd: { label: "SC", color: "#60A5FA" },
    torrserver: { label: "TR", color: "#06B6D4" },
    keitaro: { label: "KT", color: "#EC4899" },
    openclaw: { label: "OC", color: "#A855F7" },
    hikka: { label: "HK", color: "#F59E0B" },
    telemt: { label: "TM", color: "#38BDF8" },
  };

  const meta = templateLogoMeta[logo];

  return (
    <div
      className="flex h-8 w-8 items-center justify-center rounded-[12px] font-mono text-[0.75rem] font-semibold tracking-[0.08em]"
      style={{
        color: meta.color,
        background: `${meta.color}1a`,
        boxShadow: `inset 0 0 0 1px ${meta.color}22`,
      }}
      aria-hidden="true"
    >
      {meta.label}
    </div>
  );
}

function SvgTemplateHostingIcon() {
  return (
    <svg
      className="h-7 w-7 text-[color:var(--brand)]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
    >
      <rect x="4" y="5" width="16" height="6" rx="1.8" />
      <rect x="4" y="13" width="16" height="6" rx="1.8" />
      <path d="M8 8h.01M8 16h.01M11 8h6M11 16h4" />
    </svg>
  );
}

function SvgTemplateDevelopmentIcon() {
  return (
    <svg
      className="h-7 w-7 text-[color:var(--brand)]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
    >
      <path d="m8.5 8-4 4 4 4" />
      <path d="m15.5 8 4 4-4 4" />
      <path d="m13 5-2 14" />
    </svg>
  );
}

function SvgTemplateInfrastructureIcon() {
  return (
    <svg
      className="h-7 w-7 text-[color:var(--brand)]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
    >
      <path d="M5 17.5h14" />
      <path d="M7 15V9" />
      <path d="M12 15V6" />
      <path d="M17 15v-3" />
      <circle cx="7" cy="8" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="12" cy="5" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="17" cy="11" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function SvgTemplateNetworkIcon() {
  return (
    <svg
      className="h-7 w-7 text-[color:var(--brand)]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
    >
      <path d="M4.5 12a7.5 7.5 0 0 1 15 0" />
      <path d="M12 4.5c2.6 2.4 4 5 4 7.5s-1.4 5.1-4 7.5c-2.6-2.4-4-5-4-7.5s1.4-5.1 4-7.5Z" />
      <path d="M4.8 12h14.4" />
    </svg>
  );
}

function LocationsAndOsSection() {
  const { t } = useLanguage();
  const { locationsTitle, locationItems, operatingSystemsTitle, operatingSystemGroups } =
    landingPageCopy.locationsAndOs;

  return (
    <section className="section-wrap section-divider">
      <div className="shell">
        <SectionTransition>
          <SectionIntro
            heading={t(landingPageCopy.locationsAndOs.heading)}
            subheading={t(landingPageCopy.locationsAndOs.subheading)}
          />

          <div className="mt-10 grid gap-5 xl:grid-cols-[0.96fr_1.04fr]">
            <HoverCard className="card h-full overflow-hidden p-0">
              <div className="relative h-full p-6 sm:p-7">
                <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(61,123,255,0.3),transparent)]" />

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="technical-pill">{t(locationsTitle)}</p>
                    <p className="copy-muted mt-5 max-w-xl text-base leading-7">
                      {t("Выбирай исходя из требований к задержке, места хранения данных или близости к аудитории.\nChoose based on latency requirements, data residency needs, or audience proximity.")}
                    </p>
                  </div>

                  <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-[20px] border border-[rgba(109,152,255,0.16)] bg-[linear-gradient(180deg,rgba(11,17,28,0.96),rgba(16,24,39,0.9))] shadow-[0_18px_34px_rgba(0,0,0,0.24)] sm:flex">
                    <SvgLocationMarkerIcon />
                  </div>
                </div>

                {/* Cities stay data-driven here so future location adds only touch site-copy data. */}
                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {locationItems.map((location) => (
                    <LocationFlagTile
                      key={location.name}
                      flag={location.flag}
                      name={location.name}
                    />
                  ))}
                </div>
              </div>
            </HoverCard>

            <HoverCard className="card h-full overflow-hidden p-0">
              <div className="relative h-full p-6 sm:p-7">
                <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(61,123,255,0.3),transparent)]" />

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="technical-pill">{t(operatingSystemsTitle)}</p>
                    <p className="copy-muted mt-5 max-w-xl text-base leading-7">
                      {t("Каждая комбинация доступна в конфигураторе.\nEvery combination is available in the configurator.")}
                    </p>
                  </div>

                  <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-[20px] border border-[rgba(109,152,255,0.16)] bg-[linear-gradient(180deg,rgba(11,17,28,0.96),rgba(16,24,39,0.9))] shadow-[0_18px_34px_rgba(0,0,0,0.24)] sm:flex">
                    <SvgOperatingSystemStackIcon />
                  </div>
                </div>

                <div className="mt-7 grid gap-5">
                  {operatingSystemGroups.map((group) => (
                    <div key={group.title}>
                      <p className="font-mono text-[0.72rem] uppercase tracking-[0.24em] text-[color:var(--brand)]">
                        {group.title}
                      </p>
                      <div className="mt-3 grid gap-3 sm:grid-cols-2">
                        {group.items.map((item) => (
                          <OperatingSystemTile
                            key={item.name}
                            name={item.name}
                            versions={item.versions}
                            logo={item.logo}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </HoverCard>
          </div>
        </SectionTransition>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const { t } = useLanguage();
  const [firstStep, secondStep] = landingPageCopy.howItWorks.steps;

  return (
    <section className="section-wrap section-divider">
      <div className="shell">
        <SectionTransition>
          <SectionIntro heading={t(landingPageCopy.howItWorks.heading)} />

          {/* This section is intentionally presented as a short funnel: test first, then deploy. */}
          <div className="mt-10 grid gap-4 lg:grid-cols-[minmax(0,1fr)_5.75rem_minmax(0,1fr)] lg:items-center">
            <HowItWorksStepCard
              title={t(firstStep.title)}
              body={t(firstStep.body)}
              icon={<SvgTerminalStepIcon />}
            />

            <HowItWorksConnector />

            <HowItWorksStepCard
              title={t(secondStep.title)}
              body={t(secondStep.body)}
              icon={<SvgDeployStepIcon />}
            />
          </div>
        </SectionTransition>
      </div>
    </section>
  );
}

function LocationFlagTile({ flag, name }: { flag: string; name: string }) {
  const { t } = useLanguage();
  return (
    <div className="flex items-center gap-3 rounded-[20px] border border-[rgba(148,163,184,0.12)] bg-[linear-gradient(180deg,rgba(10,15,25,0.88),rgba(16,24,39,0.82))] px-4 py-3.5 shadow-[0_18px_34px_rgba(0,0,0,0.18)]">
      <LocationFlagMark name={name} fallbackFlag={flag} />
      <span className="text-[0.98rem] font-medium text-[color:var(--ink)]">
        {t(name)}
      </span>
    </div>
  );
}

function LocationFlagMark({
  name,
  fallbackFlag,
}: {
  name: string;
  fallbackFlag: string;
}) {
  const flagId = resolveLocationFlagId(name);

  if (!flagId) {
    return (
      <span className="text-[1.45rem] leading-none" aria-hidden="true">
        {fallbackFlag}
      </span>
    );
  }

  return (
    <div
      className="flex h-10 w-[3.25rem] shrink-0 items-center justify-center overflow-hidden rounded-[14px] border border-[rgba(148,163,184,0.16)] bg-[rgba(8,12,20,0.9)] shadow-[0_12px_24px_rgba(0,0,0,0.24)]"
      aria-hidden="true"
    >
      {flagId === "ru" ? <SvgFlagRussia /> : null}
      {flagId === "de" ? <SvgFlagGermany /> : null}
      {flagId === "fr" ? <SvgFlagFrance /> : null}
      {flagId === "gb" ? <SvgFlagUnitedKingdom /> : null}
      {flagId === "us" ? <SvgFlagUnitedStates /> : null}
      {flagId === "at" ? <SvgFlagAustria /> : null}
      {flagId === "nl" ? <SvgFlagNetherlands /> : null}
      {flagId === "fi" ? <SvgFlagFinland /> : null}
      {flagId === "se" ? <SvgFlagSweden /> : null}
    </div>
  );
}

function resolveLocationFlagId(name: string) {
  const normalizedName = name.includes("\n") ? name.split("\n").at(-1)?.trim() ?? name : name;
  if (normalizedName === "Moscow" || normalizedName === "Saint Petersburg") return "ru" as const;
  if (normalizedName === "Frankfurt") return "de" as const;
  if (normalizedName === "Amsterdam") return "nl" as const;
  if (normalizedName === "Paris") return "fr" as const;
  if (normalizedName === "London") return "gb" as const;
  if (normalizedName === "Vienna") return "at" as const;
  if (normalizedName === "Stockholm") return "se" as const;
  if (normalizedName === "Helsinki") return "fi" as const;
  if (normalizedName === "Charlotte (US)") return "us" as const;
  return null;
}

function FlagFrame({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 48 36" className="h-full w-full" aria-hidden="true">
      {children}
    </svg>
  );
}

function SvgFlagRussia() {
  return (
    <FlagFrame>
      <rect width="48" height="12" y="0" fill="#F8FAFC" />
      <rect width="48" height="12" y="12" fill="#2563EB" />
      <rect width="48" height="12" y="24" fill="#DC2626" />
    </FlagFrame>
  );
}

function SvgFlagGermany() {
  return (
    <FlagFrame>
      <rect width="48" height="12" y="0" fill="#111827" />
      <rect width="48" height="12" y="12" fill="#DC2626" />
      <rect width="48" height="12" y="24" fill="#F59E0B" />
    </FlagFrame>
  );
}

function SvgFlagFrance() {
  return (
    <FlagFrame>
      <rect width="16" height="36" x="0" fill="#1D4ED8" />
      <rect width="16" height="36" x="16" fill="#F8FAFC" />
      <rect width="16" height="36" x="32" fill="#DC2626" />
    </FlagFrame>
  );
}

function SvgFlagAustria() {
  return (
    <FlagFrame>
      <rect width="48" height="12" y="0" fill="#DC2626" />
      <rect width="48" height="12" y="12" fill="#F8FAFC" />
      <rect width="48" height="12" y="24" fill="#DC2626" />
    </FlagFrame>
  );
}

function SvgFlagNetherlands() {
  return (
    <FlagFrame>
      <rect width="48" height="12" y="0" fill="#DC2626" />
      <rect width="48" height="12" y="12" fill="#F8FAFC" />
      <rect width="48" height="12" y="24" fill="#2563EB" />
    </FlagFrame>
  );
}

function SvgFlagFinland() {
  return (
    <FlagFrame>
      <rect width="48" height="36" fill="#F8FAFC" />
      <rect width="8" height="36" x="13" fill="#2563EB" />
      <rect width="48" height="8" y="14" fill="#2563EB" />
    </FlagFrame>
  );
}

function SvgFlagSweden() {
  return (
    <FlagFrame>
      <rect width="48" height="36" fill="#1D4ED8" />
      <rect width="8" height="36" x="13" fill="#FACC15" />
      <rect width="48" height="8" y="14" fill="#FACC15" />
    </FlagFrame>
  );
}

function SvgFlagUnitedStates() {
  return (
    <FlagFrame>
      <rect width="48" height="36" fill="#F8FAFC" />
      <rect width="48" height="4" y="0" fill="#DC2626" />
      <rect width="48" height="4" y="8" fill="#DC2626" />
      <rect width="48" height="4" y="16" fill="#DC2626" />
      <rect width="48" height="4" y="24" fill="#DC2626" />
      <rect width="48" height="4" y="32" fill="#DC2626" />
      <rect width="21" height="20" fill="#1E3A8A" />
      <g fill="#F8FAFC">
        <circle cx="4.5" cy="4.5" r="1.1" />
        <circle cx="10.5" cy="4.5" r="1.1" />
        <circle cx="16.5" cy="4.5" r="1.1" />
        <circle cx="7.5" cy="9.5" r="1.1" />
        <circle cx="13.5" cy="9.5" r="1.1" />
        <circle cx="4.5" cy="14.5" r="1.1" />
        <circle cx="10.5" cy="14.5" r="1.1" />
        <circle cx="16.5" cy="14.5" r="1.1" />
      </g>
    </FlagFrame>
  );
}

function SvgFlagUnitedKingdom() {
  return (
    <FlagFrame>
      <rect width="48" height="36" fill="#1E3A8A" />
      <path d="M0 4 4 0 48 32 44 36Z" fill="#F8FAFC" />
      <path d="M44 0 48 4 4 36 0 32Z" fill="#F8FAFC" />
      <path d="M0 6.5 6.5 0 48 29.5 41.5 36Z" fill="#DC2626" />
      <path d="M41.5 0 48 6.5 6.5 36 0 29.5Z" fill="#DC2626" />
      <rect x="19" width="10" height="36" fill="#F8FAFC" />
      <rect y="13" width="48" height="10" fill="#F8FAFC" />
      <rect x="21" width="6" height="36" fill="#DC2626" />
      <rect y="15" width="48" height="6" fill="#DC2626" />
    </FlagFrame>
  );
}

function OperatingSystemTile({
  name,
  versions,
  logo,
}: {
  name: string;
  versions: string;
  logo: "ubuntu" | "debian" | "alma" | "rocky" | "centos" | "windows";
}) {
  return (
    <div className="rounded-[20px] border border-[rgba(148,163,184,0.12)] bg-[linear-gradient(180deg,rgba(10,15,25,0.88),rgba(16,24,39,0.82))] px-4 py-4 shadow-[0_18px_34px_rgba(0,0,0,0.18)]">
      <div className="flex items-start gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px] border border-[rgba(109,152,255,0.16)] bg-[linear-gradient(180deg,rgba(11,17,28,0.96),rgba(16,24,39,0.9))]">
          <OperatingSystemLogo logo={logo} />
        </div>

        <div className="min-w-0">
          <p className="text-[0.98rem] font-medium text-[color:var(--ink)]">{name}</p>
          <p className="copy-soft mt-2 font-mono text-[0.76rem] leading-6 sm:text-[0.8rem]">
            {versions}
          </p>
        </div>
      </div>
    </div>
  );
}

function OperatingSystemLogo({
  logo,
}: {
  logo: "ubuntu" | "debian" | "alma" | "rocky" | "centos" | "windows";
}) {
  const colorClassName =
    {
      ubuntu: "text-[#F97316]",
      debian: "text-[#E11D48]",
      alma: "text-[#22C55E]",
      rocky: "text-[#10B981]",
      centos: "text-[#A855F7]",
      windows: "text-[#60A5FA]",
    }[logo] ?? "text-[color:var(--brand)]";

  return (
    <div className={colorClassName}>
      {{
        ubuntu: <SvgUbuntuLogo />,
        debian: <SvgDebianLogo />,
        alma: <SvgAlmaLinuxLogo />,
        rocky: <SvgRockyLinuxLogo />,
        centos: <SvgCentOsLogo />,
        windows: <SvgWindowsLogo />,
      }[logo]}
    </div>
  );
}

function SvgLocationMarkerIcon() {
  return (
    <svg
      className="h-7 w-7 text-[color:var(--brand)]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
    >
      <path d="M12 20c4.2-4.2 6.3-7.4 6.3-10a6.3 6.3 0 1 0-12.6 0c0 2.6 2.1 5.8 6.3 10Z" />
      <circle cx="12" cy="10" r="2.2" />
    </svg>
  );
}

function SvgOperatingSystemStackIcon() {
  return (
    <svg
      className="h-7 w-7 text-[color:var(--brand)]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
    >
      <rect x="4" y="5" width="16" height="5" rx="1.6" />
      <rect x="4" y="14" width="16" height="5" rx="1.6" />
      <path d="M8 7.5h.01M8 16.5h.01M11 7.5h5M11 16.5h5" />
    </svg>
  );
}

function SvgUbuntuLogo() {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="4.6" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="4.2" r="1.4" fill="currentColor" />
      <circle cx="18.7" cy="15.7" r="1.4" fill="currentColor" />
      <circle cx="5.3" cy="15.7" r="1.4" fill="currentColor" />
      <path
        d="M12 6.2v-1M16.1 14.2l1 .6M7.9 14.2l-1 .6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SvgDebianLogo() {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12.8 4.8c-1.7-.4-3 .7-3 2.2 0 1.2.8 2.1 1.9 2.7-2.7.5-4.4 2.2-4.4 4.6 0 2.8 2.4 4.8 5.4 4.8 1.4 0 2.9-.4 4.1-1.1"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="13.5" cy="7" r="1.1" fill="currentColor" />
    </svg>
  );
}

function SvgAlmaLinuxLogo() {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 17.5 10.4 6.5h3.2L18 17.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M9.1 13.2h5.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function SvgRockyLinuxLogo() {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 4.8 18.6 8.6 12 19.2 5.4 8.6 12 4.8Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M9.1 11.4h5.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function SvgCentOsLogo() {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3.8 15.3 7.1 12 10.4 8.7 7.1 12 3.8Z" fill="currentColor" opacity="0.95" />
      <path d="M20.2 12 16.9 15.3 13.6 12 16.9 8.7 20.2 12Z" fill="currentColor" opacity="0.78" />
      <path d="M12 20.2 8.7 16.9 12 13.6 15.3 16.9 12 20.2Z" fill="currentColor" opacity="0.62" />
      <path d="M3.8 12 7.1 8.7 10.4 12 7.1 15.3 3.8 12Z" fill="currentColor" opacity="0.78" />
    </svg>
  );
}

function SvgWindowsLogo() {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4.5 5.5 11 4.2v7.3H4.5V5.5ZM13 4l6.5-1v8.5H13V4ZM4.5 12.8H11V20l-6.5-1v-6.2ZM13 12.8h6.5v8.2L13 20v-7.2Z" fill="currentColor" />
    </svg>
  );
}

function FaqSection() {
  return (
    <section className="section-wrap section-divider">
      <div className="shell">
        <SectionTransition contentClassName="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionIntro heading="FAQ" />
          <FaqAccordion items={landingPageCopy.faq.items} />
        </SectionTransition>
      </div>
    </section>
  );
}

function ReviewsSection() {
  const { t } = useLanguage();
  const [visibleCount, setVisibleCount] = useState(3);
  const visibleReviews = landingPageCopy.reviews.items.slice(0, visibleCount);
  const canShowMore = visibleCount < landingPageCopy.reviews.items.length;
  const canHide = visibleCount > 3;

  return (
    <section className="section-wrap section-divider">
      <div className="shell">
        <SectionTransition>
          <SectionIntro
            heading={t(landingPageCopy.reviews.heading)}
            subheading={t(landingPageCopy.reviews.subheading)}
          />

          {/* Real review copy lives in content/site-copy.ts so future moderation or source updates stay centralized. */}
          <StaggerChildren
            animated={false}
            className="mt-10 grid gap-5 lg:grid-cols-2 xl:grid-cols-3"
          >
            {visibleReviews.map((review) => (
              <HoverCard key={`${review.author}-${review.title}`} className="card h-full overflow-hidden p-0">
                <article className="relative flex h-full flex-col p-6 sm:p-7">
                  <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(61,123,255,0.3),transparent)]" />

                  <div className="flex items-center gap-1" aria-label="5 stars">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <SvgStar
                        key={index}
                        className="review-star-shine"
                        delay={index * 0.14}
                      />
                    ))}
                  </div>

                  <div className="hidden">
                    <div className="rounded-[18px] border border-[rgba(148,163,184,0.12)] bg-[linear-gradient(180deg,rgba(10,15,25,0.88),rgba(16,24,39,0.82))] px-4 py-3">
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.24em] text-[color:var(--brand)]">
                        Достоинства
                      </p>
                      <p className="copy-muted mt-2 text-sm leading-6">{review.pros}</p>
                    </div>

                    <div className="rounded-[18px] border border-[rgba(148,163,184,0.1)] bg-[linear-gradient(180deg,rgba(7,11,18,0.84),rgba(12,19,32,0.78))] px-4 py-3">
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.24em] text-[rgba(148,163,184,0.84)]">
                        Недостатки
                      </p>
                      <p className="copy-muted mt-2 text-sm leading-6">{review.cons}</p>
                    </div>
                  </div>

                  <div className="mt-5 flex-1 space-y-4">
                    {review.body.map((paragraph) => (
                      <p key={paragraph} className="copy-muted text-sm leading-7 sm:text-[0.96rem]">
                        {t(paragraph)}
                      </p>
                    ))}
                  </div>

                  <div className="mt-6 border-t border-[color:var(--line)] pt-5">
                    <p className="font-mono text-[0.72rem] uppercase tracking-[0.24em] text-[rgba(148,163,184,0.84)]">
                      {review.author}
                    </p>
                  </div>

                  {false ? (
                    <div className="mt-6 border-t border-[color:var(--line)] pt-5">
                      <a
                        href={review.sourceHref}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium text-[color:var(--brand)] transition hover:text-[color:var(--brand-deep)]"
                      >
                        Подробнее на Отзовик
                        <SvgArrowRightFlow />
                      </a>
                    </div>
                  ) : null}
                </article>
              </HoverCard>
            ))}
          </StaggerChildren>

          <div className="mt-8 flex items-center justify-center gap-3">
            {canShowMore ? (
              <button
                type="button"
                onClick={() =>
                  setVisibleCount((current) =>
                    Math.min(current + 3, landingPageCopy.reviews.items.length),
                  )
                }
                className="button-secondary min-w-[11rem] px-6 py-3 text-sm sm:text-base"
              >
                {t("Показать ещё\nSee more")}
              </button>
            ) : null}

            {canHide ? (
              <button
                type="button"
                onClick={() => setVisibleCount(3)}
                className="button-secondary min-w-[11rem] px-6 py-3 text-sm sm:text-base"
              >
                {t("Скрыть\nHide")}
              </button>
            ) : null}
          </div>
        </SectionTransition>
      </div>
    </section>
  );
}

function FinalCtaSection({ funnelHref }: LandingPageProps) {
  const { t } = useLanguage();
  return (
    <section className="section-wrap section-divider">
      <div className="shell">
        <SectionTransition>
          <div className="panel-featured relative overflow-hidden p-8 sm:p-10 lg:p-12">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(61,123,255,0.16),transparent_42%)]" />
            <div className="absolute inset-x-[12%] top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(61,123,255,0.3),transparent)]" />

            <div className="relative mx-auto max-w-[58rem]">
              <div className="mx-auto max-w-3xl text-center">
                <TextReveal
                  as="h2"
                  className="mt-4 text-[2.7rem] font-semibold leading-[1.02] tracking-[-0.04em] sm:text-[3.35rem]"
                  delay={0.05}
                >
                  {t(landingPageCopy.finalCta.heading)}
                </TextReveal>
                <p className="copy-muted mt-5 text-[1.12rem] leading-8 sm:text-[1.25rem] sm:leading-9">
                  {t(landingPageCopy.finalCta.subheading)}
                </p>
              </div>

              <div className="mt-10 rounded-[30px] border border-[rgba(148,163,184,0.14)] bg-[linear-gradient(180deg,rgba(10,15,25,0.96),rgba(16,24,39,0.92))] p-5 shadow-[0_28px_54px_rgba(0,0,0,0.34)] sm:p-6">
                <div className="flex flex-col items-center gap-5 text-center">
                  <FunnelLink
                    href={funnelHref}
                    className="button-primary button-primary-shimmer min-w-[18rem] px-8 py-5 text-base sm:min-w-[21rem] sm:px-10 sm:text-lg"
                  >
                    {t(landingPageCopy.finalCta.cta)}
                  </FunnelLink>

                  <p className="copy-soft max-w-xl text-sm leading-6 sm:text-base">
                    {t(landingPageCopy.finalCta.supportingLine)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </SectionTransition>
      </div>
    </section>
  );
}

function SvgStar({
  className,
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  return (
    <svg
      className={["h-4 w-4 fill-current text-[#FFD166]", className].filter(Boolean).join(" ")}
      viewBox="0 0 20 20"
      style={{ animationDelay: `${delay}s` }}
      aria-hidden="true"
    >
      <path d="m10 2.3 2.37 4.8 5.3.77-3.83 3.74.9 5.28L10 14.41l-4.74 2.48.9-5.28L2.33 7.87l5.3-.77L10 2.3Z" />
    </svg>
  );
}

