import type { Metadata } from "next";

import { LandingPage } from "@/components/landing/landing-page";
import { buildOfferHref, type RouteSearchParams } from "@/lib/funnel";

export const metadata: Metadata = {
  title: "AÉZA | Direct Offer",
  description:
    "A direct-offer landing page that sends visitors straight to AÉZA account creation.",
};

type HomePageProps = {
  searchParams: Promise<RouteSearchParams>;
};

export default async function HomePage({ searchParams }: HomePageProps) {
  const resolvedSearchParams = await searchParams;

  return <LandingPage offerHref={buildOfferHref(resolvedSearchParams)} />;
}
