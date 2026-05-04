# AÉZA Funnel

Production-ready two-page funnel built with Next.js, TypeScript, Tailwind CSS, App Router, and Framer Motion.

## What it is

This project implements a focused conversion flow for AÉZA:

`Landing page -> free test -> email capture for cashback -> buy server / create account`

The landing page is responsible for credibility, product clarity, and driving the visitor into the test flow.

The funnel page is intentionally narrow: test the server first, enter an email to claim 15% cashback, then continue to account creation.

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Start development:

```bash
npm run dev
```

3. Open:

```text
http://localhost:3000
```

## Project structure

```text
app/
  page.tsx
  free-test/page.tsx
  layout.tsx
  globals.css
components/
  landing/landing-page.tsx
  funnel/funnel-page.tsx
  funnel/funnel-flow.tsx
  motion/fade-in.tsx
  ui/
content/
  site-copy.ts
docs/
  CLAUDE_CODE_MAP.md
lib/
  analytics.ts
  funnel.ts
```

## Where to change important things

### Edit the hero showcase

- File: [components/ui/showcase-frame.tsx](/d:/Code%20projects/Landing%20pages/3/components/ui/showcase-frame.tsx)
- The hero is now a static, code-driven showcase panel with status cards and center artwork.
- Adjust the internal `HeroShowcaseArtwork` block if you want to change the visual direction.
- Keep the outer frame unless you want to redesign the hero media system.

### Replace the Terminator embed

- File: [components/ui/terminal-placeholder.tsx](/d:/Code%20projects/Landing%20pages/3/components/ui/terminal-placeholder.tsx)
- Replace the placeholder shell area with the real iframe or embed.
- Keep the surrounding shell/window chrome if you want the technical framing to stay consistent.

### Change CTA URLs

- File: [content/site-copy.ts](/d:/Code%20projects/Landing%20pages/3/content/site-copy.ts)
- `siteConfig.funnelRoute` controls the internal route for the landing page CTA.
- `siteConfig.signupBaseUrl` controls the final external destination for `Buy server — create account`.

### Connect email capture

- File: [lib/funnel.ts](/d:/Code%20projects/Landing%20pages/3/lib/funnel.ts)
- `submitCashbackClaim()` is the handoff point for the cashback/email capture API.
- Set `NEXT_PUBLIC_AEZA_EMAIL_CAPTURE_ENDPOINT` to activate the POST request flow.

### Inject analytics

- File: [lib/analytics.ts](/d:/Code%20projects/Landing%20pages/3/lib/analytics.ts)
- `trackFunnelEvent()` is the single frontend hook for analytics/event dispatch.
- Right now it pushes into `window.dataLayer` if one exists.

### Connect redirect logic and signup parameters

- File: [lib/funnel.ts](/d:/Code%20projects/Landing%20pages/3/lib/funnel.ts)
- `buildSignupUrl()` is where redirect params are assembled.
- This is where you append email, cashback eligibility, attribution, consent, funnel ID, and variant flags.

### Add UTM handling

- Files:
  [app/page.tsx](/d:/Code%20projects/Landing%20pages/3/app/page.tsx)
  [lib/funnel.ts](/d:/Code%20projects/Landing%20pages/3/lib/funnel.ts)
- The landing page CTA already preserves allowed attribution params when moving users into `/free-test`.
- Extend `allowedAttributionParams` if the marketing stack needs more keys.

## Content rules

- The page copy lives in [content/site-copy.ts](/d:/Code%20projects/Landing%20pages/3/content/site-copy.ts).
- The provided funnel copy is intentionally centralized and rendered directly.
- If copy changes are needed, update that file instead of rewriting strings across components.
- The original supplied wording should remain exact unless the business explicitly replaces it.

## Notes for the next developer

- Keep the landing page section order unchanged.
- Keep the funnel page sequence unchanged.
- Do not add navigation or alternate exits to `/free-test`.
- If you add backend integrations, prefer extending `lib/funnel.ts` and `lib/analytics.ts` before touching the page structure.
