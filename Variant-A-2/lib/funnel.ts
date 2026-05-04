import { siteConfig } from "@/content/site-copy";

// Разрешенные параметры атрибуции.
// Если маркетинг добавит новые UTM/click_id/source поля, расширять нужно этот список.
export const allowedAttributionParams = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "source",
  "medium",
  "campaign",
  "variant",
  "funnelId",
] as const;

export type CashbackClaimInput = {
  email: string;
  marketingConsent: boolean;
  attribution: URLSearchParams;
};

type SearchParamsLike = Pick<URLSearchParams, "forEach" | "get">;

export type RouteSearchParams = Record<string, string | string[] | undefined>;

export function buildAttributionParams(
  currentSearchParams?: SearchParamsLike | RouteSearchParams,
) {
  const sourceParams = new URLSearchParams();

  if (!currentSearchParams) {
    // Даже без UTM мы принудительно добавляем variant/funnelId,
    // чтобы backend и аналитика понимали источник лида.
    sourceParams.set("variant", siteConfig.variant);
    sourceParams.set("funnelId", siteConfig.funnelId);
    return sourceParams;
  }

  if (
    typeof currentSearchParams.get === "function" &&
    typeof currentSearchParams.forEach === "function"
  ) {
    currentSearchParams.forEach((value, key) => {
      if (
        allowedAttributionParams.includes(
          key as (typeof allowedAttributionParams)[number],
        )
      ) {
        sourceParams.set(key, value);
      }
    });
  } else {
    Object.entries(currentSearchParams).forEach(([key, value]) => {
      if (
        !allowedAttributionParams.includes(
          key as (typeof allowedAttributionParams)[number],
        )
      ) {
        return;
      }

      if (Array.isArray(value)) {
        const lastValue = value.at(-1);

        if (lastValue) {
          sourceParams.set(key, lastValue);
        }

        return;
      }

      if (value) {
        sourceParams.set(key, value);
      }
    });
  }

  if (!sourceParams.has("variant")) {
    sourceParams.set("variant", siteConfig.variant);
  }

  if (!sourceParams.has("funnelId")) {
    sourceParams.set("funnelId", siteConfig.funnelId);
  }

  return sourceParams;
}

export function buildFunnelHref(currentSearchParams?: SearchParamsLike | RouteSearchParams) {
  // Landing page не должна знать деталей query-параметров.
  // Вся логика сборки funnel href централизована здесь.
  const params = buildAttributionParams(currentSearchParams);

  const query = params.toString();

  return query ? `${siteConfig.funnelRoute}?${query}` : siteConfig.funnelRoute;
}

export function buildOfferHref(currentSearchParams?: SearchParamsLike | RouteSearchParams) {
  const params = buildAttributionParams(currentSearchParams);
  const query = params.toString();

  return query ? `${siteConfig.signupBaseUrl}?${query}` : siteConfig.signupBaseUrl;
}

export function buildSignupUrl(input: CashbackClaimInput) {
  // Финальный redirect URL для signup / account creation / checkout.
  // Здесь dev-команда должна держать все обязательные поля для CRM, cashback и postback.
  const redirectParams = new URLSearchParams();

  input.attribution.forEach((value, key) => {
    if (allowedAttributionParams.includes(key as (typeof allowedAttributionParams)[number])) {
      redirectParams.set(key, value);
    }
  });

  redirectParams.set("email", input.email);
  redirectParams.set("cashbackEligibility", "15_percent_first_top_up");
  redirectParams.set("marketingConsent", input.marketingConsent ? "true" : "false");
  redirectParams.set("variant", redirectParams.get("variant") ?? siteConfig.variant);
  redirectParams.set("funnelId", redirectParams.get("funnelId") ?? siteConfig.funnelId);

  const query = redirectParams.toString();

  return query ? `${siteConfig.signupBaseUrl}?${query}` : siteConfig.signupBaseUrl;
}

export async function submitCashbackClaim(input: CashbackClaimInput) {
  const captureEndpoint = process.env.NEXT_PUBLIC_AEZA_EMAIL_CAPTURE_ENDPOINT;

  // Пока endpoint не подключен, UI работает как заглушка:
  // редирект продолжается, но email не сохраняется во внешнюю систему.
  if (!captureEndpoint) {
    return { ok: true, skipped: true as const };
  }

  const response = await fetch(captureEndpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      // Здесь удобно расширять payload: session_id, client_id, click_id,
      // origin page, browser metadata, CRM tags и т.д.
      email: input.email,
      marketingConsent: input.marketingConsent,
      cashbackEligibility: "15_percent_first_top_up",
      variant: input.attribution.get("variant") ?? siteConfig.variant,
      funnelId: input.attribution.get("funnelId") ?? siteConfig.funnelId,
      attribution: Object.fromEntries(input.attribution.entries()),
    }),
  });

  return { ok: response.ok, skipped: false as const };
}
