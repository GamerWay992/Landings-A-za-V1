"use client";

type EventPayload = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function trackFunnelEvent(event: string, payload: EventPayload = {}) {
  // Единая клиентская точка для аналитики.
  // Сюда удобно подключать GTM, Meta Pixel, PostHog, Amplitude
  // или внутренний collector, не засоряя UI-компоненты.
  if (typeof window === "undefined") {
    return;
  }

  window.dataLayer?.push({
    event,
    ...payload,
  });
}
