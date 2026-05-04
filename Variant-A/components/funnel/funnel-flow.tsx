"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";

import { funnelPageCopy } from "@/content/site-copy";
import { trackFunnelEvent } from "@/lib/analytics";
import { buildSignupUrl, submitCashbackClaim } from "@/lib/funnel";
import { useLanguage } from "@/lib/language-context";

import { SectionTransition } from "@/components/motion/section-transition";
import { TextReveal } from "@/components/motion/text-reveal";
import { Button } from "@/components/ui/button";
import { TerminalPlaceholder } from "@/components/ui/terminal-placeholder";
const cashbackHeroImage = "/images/hero-showcase.webp";
const cashbackOfferImage = "/images/pricing-hardware.webp";

type FunnelFlowProps = {
  initialAttributionQuery: string;
};

export function FunnelFlow({ initialAttributionQuery }: FunnelFlowProps) {
  const { t } = useLanguage();

  // Эти состояния критичны для backend-интеграции:
  // email и consent должны сохраниться в БД / CRM до перехода в основной продукт.
  const [email, setEmail] = useState("");
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isEmailReady = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;

    if (!form.reportValidity()) {
      trackFunnelEvent("aeza_funnel_validation_error", {
        step: "email_capture",
      });
      return;
    }

    setIsSubmitting(true);

    // Здесь собираются все UTM/source/variant/funnelId.
    // Эти параметры должны доживать до signup/create-account,
    // чтобы команда могла считать конверсии по каналам.
    const attribution = new URLSearchParams(initialAttributionQuery);
    const targetUrl = buildSignupUrl({
      email,
      marketingConsent,
      attribution,
    });

    try {
      // TODO для backend/devops:
      // сюда подключается реальный endpoint сохранения email в БД / CRM / ESP.
      const captureResult = await submitCashbackClaim({
        email,
        marketingConsent,
        attribution,
      });

      if (!captureResult.ok) {
        throw new Error("Cashback capture request failed.");
      }

      trackFunnelEvent("aeza_cashback_claimed", {
        marketingConsent,
      });

      window.location.assign(targetUrl);
      return;
    } catch {
      trackFunnelEvent("aeza_cashback_capture_error", {
        step: "email_capture",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="overflow-x-clip">
      <section className="section-wrap section-divider">
        <div className="mx-auto w-full max-w-[90rem] px-5 sm:px-6 lg:px-8">
          <SectionTransition>
            <div className="max-w-3xl">
              <p className="eyebrow">{t(funnelPageCopy.serverTest.contextLine)}</p>
            </div>

            <div className="mt-8">
              <TerminalPlaceholder />
            </div>
          </SectionTransition>
        </div>
      </section>

      <form onSubmit={handleSubmit}>
        <section className="section-wrap">
          <div className="shell">
            <SectionTransition contentClassName="-mt-[15%] grid gap-8 lg:grid-cols-[1.04fr_0.96fr]">
              <div className="panel relative overflow-hidden border-[rgba(109,152,255,0.22)] bg-[linear-gradient(180deg,rgba(8,12,20,0.98),rgba(15,24,39,0.94))] p-0 shadow-[0_36px_84px_rgba(0,0,0,0.42)]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(61,123,255,0.2),transparent_42%)]" />

                <div className="relative aspect-[16/10] overflow-hidden border-b border-[rgba(109,152,255,0.16)]">
                  <Image
                    src={cashbackHeroImage}
                    alt="Aeza promotional server artwork"
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 42vw, 100vw"
                    priority
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,10,18,0.08),rgba(6,10,18,0.28))]" />
                </div>

                <div className="relative p-8 text-center sm:p-10">
                  <div className="mx-auto max-w-3xl text-center">
                    <TextReveal
                      as="h2"
                      className="text-[2.45rem] font-semibold leading-[1.02] tracking-[-0.04em] text-balance sm:text-[3rem]"
                      delay={0.05}
                    >
                      {t(funnelPageCopy.purchase.heading)}
                    </TextReveal>
                    <p className="mt-4 font-mono text-sm uppercase tracking-[0.18em] text-[color:var(--ink-soft)]">
                      {t(funnelPageCopy.purchase.specs)}
                    </p>
                    <p className="copy-muted mt-5 text-base leading-7 sm:text-lg">
                      {t(funnelPageCopy.purchase.cashbackReminder)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="panel relative overflow-hidden border-[rgba(109,152,255,0.2)] bg-[linear-gradient(180deg,rgba(10,16,28,0.98),rgba(16,24,39,0.94))] p-8 shadow-[0_34px_80px_rgba(0,0,0,0.4)] sm:p-10">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(61,123,255,0.16),transparent_36%)]" />

                <div className="relative mx-auto mb-7 w-full max-w-[23rem] overflow-hidden rounded-[26px] border border-[rgba(109,152,255,0.2)] bg-[rgba(8,12,20,0.88)] shadow-[0_24px_54px_rgba(0,0,0,0.34)]">
                  <div className="relative aspect-[16/11]">
                    <Image
                      src={cashbackOfferImage}
                      alt="Ryzen server cashback offer artwork"
                      fill
                      className="object-cover"
                      sizes="(min-width: 1024px) 22vw, 100vw"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,10,18,0.02),rgba(6,10,18,0.26))]" />
                  </div>
                </div>

                <div className="relative space-y-5">
                  <p className="technical-pill">
                    {t(funnelPageCopy.bonusCapture.bonusHeading)}
                  </p>
                  <p className="text-sm font-medium text-[color:var(--brand)] sm:text-base">
                    {t(funnelPageCopy.bonusCapture.urgencyLine)}
                  </p>

                  <div>
                    <label className="sr-only" htmlFor="cashback-email">
                      Email
                    </label>
                    {/* Основное поле email capture.
                        При необходимости серверной валидации лучше усиливать API-слой, а не усложнять JSX. */}
                    <input
                      id="cashback-email"
                      type="email"
                      name="email"
                      autoComplete="email"
                        required
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        className="field border-[rgba(109,152,255,0.18)] bg-[rgba(6,10,18,0.82)] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
                        placeholder="Email"
                      />
                  </div>

                  <div className="rounded-3xl border border-[rgba(109,152,255,0.16)] bg-[rgba(10,16,28,0.86)] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">
                    <label className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        name="marketingConsent"
                        checked={marketingConsent}
                        onChange={(event) => setMarketingConsent(event.target.checked)}
                        className="mt-1 size-4 rounded border-[color:var(--line-strong)] text-[color:var(--brand)] focus:ring-[color:var(--brand)]"
                      />
                      <span>
                        <span className="text-sm font-medium leading-6 text-[color:var(--ink)]">
                          {t(funnelPageCopy.bonusCapture.consent)}
                        </span>
                        <span className="copy-soft mt-2 block text-sm leading-6">
                          {t(funnelPageCopy.bonusCapture.microcopy)}
                        </span>
                      </span>
                    </label>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <Button
                      type="submit"
                      fullWidth
                      disabled={isSubmitting || !isEmailReady}
                      className="w-full shadow-[0_18px_44px_rgba(36,87,214,0.28)] sm:w-auto sm:min-w-[18rem]"
                    >
                      {isSubmitting
                        ? t("Применяем кэшбэк...\nApplying cashback...")
                        : t("Забрать предложение\nTake the Offer")}
                    </Button>
                  </div>
                </div>
              </div>
            </SectionTransition>
          </div>
        </section>
      </form>
    </main>
  );
}
