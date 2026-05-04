import type { Metadata } from "next";

import { LandingPage } from "@/components/landing/landing-page";
import { buildFunnelHref, type RouteSearchParams } from "@/lib/funnel";

export const metadata: Metadata = {
  title: "AÉZA | Test First, Then Buy",
  description:
    "A premium two-page funnel that moves visitors from a free server test to account creation.",
};

type HomePageProps = {
  searchParams: Promise<RouteSearchParams>;
};

export default async function HomePage({ searchParams }: HomePageProps) {
  // Страница 1 воронки: здесь мы только прогреваем пользователя
  // и отправляем его в test-first flow через buildFunnelHref().
  const resolvedSearchParams = await searchParams;

  return <LandingPage funnelHref={buildFunnelHref(resolvedSearchParams)} />;
}
