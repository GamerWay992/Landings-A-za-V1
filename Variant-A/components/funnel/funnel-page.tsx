import { FunnelFlow } from "@/components/funnel/funnel-flow";

type FunnelPageProps = {
  initialAttributionQuery: string;
};

export function FunnelPage({ initialAttributionQuery }: FunnelPageProps) {
  // Тонкая обертка нужна, чтобы при необходимости добавить сюда
  // серверные проверки, feature flags или A/B routing без переписывания flow.
  return <FunnelFlow initialAttributionQuery={initialAttributionQuery} />;
}
