# CLAUDE_CODE_MAP

## 1. Project overview

This project is a two-page conversion funnel for AÉZA.

The conversion logic is intentionally linear:

`Landing page -> free server test -> email capture for 15% cashback -> buy server / create account`

Page 1 exists to make the infrastructure offer feel credible, clear, premium, and test-worthy.

Page 2 exists to complete exactly one job:

1. Let the visitor test the server immediately.
2. Capture the visitor email in exchange for 15% cashback.
3. Redirect the visitor into AÉZA account creation with attribution and cashback parameters attached.

## 2. Route map

- `/`
  - Landing page.
  - Responsible for product framing, trust, workload fit, pricing clarity, and sending the visitor into the test flow.
- `/free-test`
  - Funnel page.
  - Responsible for the live test area, cashback email capture, and the final buy/create-account CTA.

## 3. Component map

### Main page components

- [components/landing/landing-page.tsx](/d:/Code%20projects/Landing%20pages/3/components/landing/landing-page.tsx)
  - Composes all landing page sections in the required order.
  - Page-specific.
- [components/funnel/funnel-page.tsx](/d:/Code%20projects/Landing%20pages/3/components/funnel/funnel-page.tsx)
  - Thin wrapper for the funnel flow.
  - Page-specific.
- [components/funnel/funnel-flow.tsx](/d:/Code%20projects/Landing%20pages/3/components/funnel/funnel-flow.tsx)
  - Client-side form/redirect logic for the funnel page.
  - Page-specific.

### Reusable UI components

- [components/ui/button.tsx](/d:/Code%20projects/Landing%20pages/3/components/ui/button.tsx)
  - Shared button and link button primitives.
- [components/ui/funnel-link.tsx](/d:/Code%20projects/Landing%20pages/3/components/ui/funnel-link.tsx)
  - Shared internal CTA link primitive used by landing page sections.
- [components/ui/section-intro.tsx](/d:/Code%20projects/Landing%20pages/3/components/ui/section-intro.tsx)
  - Shared section heading/subheading pattern.
- [components/ui/showcase-frame.tsx](/d:/Code%20projects/Landing%20pages/3/components/ui/showcase-frame.tsx)
  - Reusable premium media frame for the hero showcase artwork.
- [components/ui/audience-showcase-card.tsx](/d:/Code%20projects/Landing%20pages/3/components/ui/audience-showcase-card.tsx)
  - Reusable split-layout audience card used only by the `Who it’s for` section.
  - Owns the capability-row UI and the future-ready media slot wrapper for each audience card.
- [components/ui/terminal-placeholder.tsx](/d:/Code%20projects/Landing%20pages/3/components/ui/terminal-placeholder.tsx)
  - Reusable technical shell placeholder for the future Terminator embed.
- [components/motion/fade-in.tsx](/d:/Code%20projects/Landing%20pages/3/components/motion/fade-in.tsx)
  - Shared subtle entrance animation wrapper using Framer Motion.

## 4. Section hierarchy

### Page 1: `/`

1. Hero
2. Who it’s for
3. Why choose us
4. Pricing
5. One-click installs
6. Locations + OS
7. How it works
8. Reviews
9. Final CTA
10. FAQ

### Page 2: `/free-test`

1. Server test zone
2. Email capture + bonus zone
3. Purchase CTA zone

## 5. Styling system

Shared styling lives in [app/globals.css](/d:/Code%20projects/Landing%20pages/3/app/globals.css).

Key patterns:

- `.shell`
  - Shared page container width and horizontal padding.
- `.section-wrap`
  - Shared vertical rhythm for sections.
- `.panel` / `.card`
  - Shared premium surface treatments with soft shadows and controlled radii.
- `AudienceShowcaseCard`
  - Uses local component-level layout primitives instead of global one-off classes.
  - The desktop/mobile ordering for copy, media, and capability rows is controlled inside the component.
- `.button-primary` / `.button-secondary`
  - Shared CTA treatments.
- `.eyebrow` / `.technical-pill`
  - Shared technical UI labels.

Typography:

- `Manrope` is the primary font.
- `IBM Plex Mono` is used for technical labels and specs.

Visual direction:

- Dark graphite / near-black base
- Blue infrastructure accents
- Soft borders
- Controlled shadows
- Minimal motion

## 6. Content structure

- All primary copy is centralized in [content/site-copy.ts](/d:/Code%20projects/Landing%20pages/3/content/site-copy.ts).
- The landing page and funnel page render from that source instead of scattering strings across components.
- `siteConfig` in the same file stores the route-level and external CTA configuration.
- Audience cards now also include stable non-copy IDs:
  - `developers`
  - `agencies`
  - `automation`
  - `self-hosting`
  - These IDs drive card-specific media placeholder chrome without coupling layout behavior to visible titles.
- The `locationsAndOs` block now also contains structured location items with flags and operating system groups with logo keys so the section can render visual tiles instead of plain text cards.

### Hardcoded vs. extractable

- Current marketing copy is hardcoded intentionally because the brief requires exact wording.
- If the business later wants CMS-like editing, content can be extracted from `content/site-copy.ts` into JSON or a remote source.
- Until then, the copy should remain exact and centralized.

## 7. Integration points

### Hero showcase artwork

- File: [components/ui/showcase-frame.tsx](/d:/Code%20projects/Landing%20pages/3/components/ui/showcase-frame.tsx)
- The hero stage is now static JSX/CSS artwork inside the existing premium frame.
- Adjust `HeroShowcaseArtwork` if a new visual direction or brand treatment is needed.

### Terminator embed

- File: [components/ui/terminal-placeholder.tsx](/d:/Code%20projects/Landing%20pages/3/components/ui/terminal-placeholder.tsx)
- The placeholder shell can be swapped for a real iframe/embed without changing surrounding layout.
- The typed-output mock now scrolls inside its own fixed-height viewport; do not reintroduce document-level `scrollIntoView()` behavior.

### Audience media slots

- Files:
  [components/ui/audience-showcase-card.tsx](/d:/Code%20projects/Landing%20pages/3/components/ui/audience-showcase-card.tsx)
  [components/landing/landing-page.tsx](/d:/Code%20projects/Landing%20pages/3/components/landing/landing-page.tsx)
- `AudienceMediaStage` is the future insertion point for per-audience artwork, video, image sequences, or transparent assets.
- `AudiencePlaceholderChrome` is intentionally lightweight placeholder chrome only; replace the `mediaSlot` prop first when real assets are ready.

### Email capture API

- File: [lib/funnel.ts](/d:/Code%20projects/Landing%20pages/3/lib/funnel.ts)
- Function: `submitCashbackClaim()`
- Controlled through `NEXT_PUBLIC_AEZA_EMAIL_CAPTURE_ENDPOINT`

### Tracking / analytics

- File: [lib/analytics.ts](/d:/Code%20projects/Landing%20pages/3/lib/analytics.ts)
- Function: `trackFunnelEvent()`
- Current behavior: pushes to `window.dataLayer` when available

### Redirect params

- File: [lib/funnel.ts](/d:/Code%20projects/Landing%20pages/3/lib/funnel.ts)
- Function: `buildSignupUrl()`
- This is where email, cashback eligibility, consent, source, medium, campaign, variant, and funnel ID are appended.

### Cashback logic

- File: [lib/funnel.ts](/d:/Code%20projects/Landing%20pages/3/lib/funnel.ts)
- Cashback eligibility is currently represented by `cashbackEligibility=15_percent_first_top_up`
- If backend rules become more complex, keep that logic centralized there.

### A/B testing logic

- Files:
  [app/page.tsx](/d:/Code%20projects/Landing%20pages/3/app/page.tsx)
  [lib/funnel.ts](/d:/Code%20projects/Landing%20pages/3/lib/funnel.ts)
- `siteConfig.variant` and `siteConfig.funnelId` are already wired into the redirect flow.
- A/B variants can be expanded by branching content or route params while preserving the same page architecture.

## 8. Editable zones

### Design changes

- Edit [app/globals.css](/d:/Code%20projects/Landing%20pages/3/app/globals.css) for system-level styling.
- Edit [components/landing/landing-page.tsx](/d:/Code%20projects/Landing%20pages/3/components/landing/landing-page.tsx) for landing section layout adjustments.
- Edit [components/ui/audience-showcase-card.tsx](/d:/Code%20projects/Landing%20pages/3/components/ui/audience-showcase-card.tsx) for the `Who it’s for` card proportions, capability rows, and media-stage layout.
- Edit [components/funnel/funnel-flow.tsx](/d:/Code%20projects/Landing%20pages/3/components/funnel/funnel-flow.tsx) for funnel zone layout changes.
- Edit [content/site-copy.ts](/d:/Code%20projects/Landing%20pages/3/content/site-copy.ts) when changing location flags, OS names, versions, or logo mappings for the redesigned Locations + OS section.

### Copy changes

- Edit [content/site-copy.ts](/d:/Code%20projects/Landing%20pages/3/content/site-copy.ts).
- Avoid changing copy inline inside section components.

### CTA behavior changes

- Edit [app/page.tsx](/d:/Code%20projects/Landing%20pages/3/app/page.tsx) for landing-to-funnel behavior.
- Edit [lib/funnel.ts](/d:/Code%20projects/Landing%20pages/3/lib/funnel.ts) for final redirect behavior.

### Backend / API integration changes

- Edit [lib/funnel.ts](/d:/Code%20projects/Landing%20pages/3/lib/funnel.ts) first.
- Keep page components thin and let integrations stay in `lib/`.

## 9. Developer continuation notes

If Claude Code is asked to continue, the most likely next steps are:

1. Refresh the static hero showcase artwork if the brand direction changes.
2. Replace the terminal placeholder with the real Terminator embed.
3. Wire the cashback/email POST endpoint.
4. Replace the temporary signup URL with the final AÉZA destination.
5. Add actual analytics events and event naming required by the growth stack.
6. Add persistent UTM/session storage if attribution must survive longer than the current navigation chain.

### Safe refactor zones

- Reusable UI components in `components/ui/`
- Animation tuning in `components/motion/fade-in.tsx`
- Shared styling tokens in `app/globals.css`
- Redirect and attribution helpers in `lib/funnel.ts`
- Audience card media placeholders and layout split in `components/ui/audience-showcase-card.tsx`

### Areas where copy must not be touched

- All business-facing copy in [content/site-copy.ts](/d:/Code%20projects/Landing%20pages/3/content/site-copy.ts)
- Any funnel text tied directly to the supplied brief should remain exact unless the business explicitly replaces it

## 10. File tree summary

```text
app/
  free-test/
    page.tsx                  # Funnel route entry
  globals.css                 # Theme tokens, utilities, shared classes
  layout.tsx                  # Global layout, fonts, metadata base
  page.tsx                    # Landing route entry
components/
  funnel/
    funnel-flow.tsx           # Client-side email capture and redirect logic
    funnel-page.tsx           # Funnel wrapper
  landing/
    landing-page.tsx          # All landing sections in required order
  motion/
    fade-in.tsx               # Subtle section reveal animation
  ui/
    audience-showcase-card.tsx # Premium split-layout cards for the Who it's for section
    button.tsx                # Shared button primitives
    funnel-link.tsx           # Shared internal CTA link wrapper
    section-intro.tsx         # Reusable section heading block
    showcase-frame.tsx        # Hero showcase artwork frame
    terminal-placeholder.tsx  # Terminator embed placeholder frame
content/
  site-copy.ts                # Exact copy plus site config
docs/
  CLAUDE_CODE_MAP.md          # AI/developer handoff map
lib/
  analytics.ts                # Analytics hook point
  funnel.ts                   # Redirect, UTM, cashback capture helpers
package.json                  # Project scripts and dependencies
```
