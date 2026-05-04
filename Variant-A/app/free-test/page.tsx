import type { Metadata } from "next";

import { FunnelPage } from "@/components/funnel/funnel-page";
import { buildAttributionParams, type RouteSearchParams } from "@/lib/funnel";

export const metadata: Metadata = {
  title: "AÉZA | Free Server Test",
  description:
    "The focused funnel step where visitors test the server, claim cashback, and continue to account creation.",
};

type FreeTestPageProps = {
  searchParams: Promise<RouteSearchParams>;
};

export default async function FreeTestPage({
  searchParams,
}: FreeTestPageProps) {
  // Страница 2 воронки: без лишней навигации и альтернативных путей.
  // Любые изменения сценария нужно согласовывать с логикой атрибуции и CRM.
  const resolvedSearchParams = await searchParams;

  return (
    <FunnelPage
      initialAttributionQuery={buildAttributionParams(
        resolvedSearchParams,
      ).toString()}
    />
  );
}
