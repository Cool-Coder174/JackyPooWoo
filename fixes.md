# JackyPooWoo Website Audit — `/about` page & site-wide

**Audited:** 2026-02-21  
**URL:** `http://localhost/about` (Next.js 14 dev server)  
**Framework:** Next.js 14 (App Router) + Tailwind CSS 3 + Framer Motion  
**Design system:** Custom "sticker / craft-paper" aesthetic with shared `@jackypoowoo/ui` package

---

## Executive Summary — Top 5 Fixes

| # | Fix | Why | Impact | Effort |
|---|-----|-----|--------|--------|
| 1 | **Darken link color for WCAG AA** | `clay` (#A0522D) on `cardboard-paper` (#D4B896) = ~3.0:1 contrast — fails AA (needs 4.5:1). All links are unreadable for low-vision users. | High | 5 min |
| 2 | **Add background to nav containers** | Desktop sidebar and mobile bottom bar have no backdrop — sticker buttons float over page content with no visual grounding. | High | 10 min |
| 3 | **Fix heading hierarchy** | About page jumps from `<h1>` to `<h3>` (panel titles), skipping `<h2>`. Harms screen-reader navigation and SEO. | Medium | 5 min |
| 4 | **Add skip-to-content & improve metadata** | No skip link, meta description is just "JackyPooWoo". Missing standard accessibility and SEO baseline. | Medium | 10 min |
| 5 | **Polish empty/placeholder states** | `twitch.audit.json` returns empty arrays — the live page shows a barren layout with a grey "hero placeholder" box and one lonely "More info coming soon!" card. | High | 20 min |

---

## Detailed Audit Report

### 1. Visual — Layout & Spacing

| Issue | Severity | Details |
|-------|----------|---------|
| Nav has no background | High | `StickerNav` desktop (96px fixed left) and mobile (80px fixed bottom) render with `background: none`. Stickers overlap scrollable content. |
| Tight nav offset | Low | `md:pl-24` (96px) matches sidebar width exactly — no breathing room between nav edge and content. |
| Inconsistent gap scale | Low | Gap values jump between 3, 4, 6, 8 across pages. Not following a strict spacing scale. |
| PaperSection has no border-radius when `torn={false}` | Low | Feels like a rectangular block with sharp corners. |

### 2. Visual — Typography

| Issue | Severity | Details |
|-------|----------|---------|
| Fredoka loaded at weight 400 only | Medium | Headings use Fredoka but only "regular" weight. Loading 600 or 700 would give headings more visual punch. |
| Heading hierarchy broken | Medium | `/about` goes h1 → h3, skipping h2. `/schedule` and `/shoutout` also use h3 for card titles inside h1 sections with no h2. |

### 3. Visual — Color & Contrast

| Pair | Ratio | WCAG AA (4.5:1) | Fix |
|------|-------|------------------|-----|
| `inkDark` (#1A1208) on `cardboard-paper` (#D4B896) | ~9.2:1 | Pass | — |
| `clay` (#A0522D) on `cardboard-paper` (#D4B896) | ~3.0:1 | **Fail** | Darken to #6B3A1F (~5.0:1) |
| `ink` (#F5EDD8) on `grass` (#2C4A1E) | ~7.5:1 | Pass | — |
| `inkDark` on white background | ~18:1 | Pass | — |

### 4. Accessibility

| Issue | Severity | Details |
|-------|----------|---------|
| No skip-to-content link | Medium | Keyboard users must tab through all 5 nav stickers before reaching content. |
| Missing `width`/`height` on hero `<img>` | Medium | Potential CLS (Cumulative Layout Shift) when image loads. |
| Bare `<a>` tags instead of Next.js `<Link>` | Low | Full page reloads on every nav click instead of client-side transitions. |
| Generic meta description | Low | `<meta name="description" content="JackyPooWoo">` — not descriptive for SEO. |

### 5. Performance

| Issue | Severity | Details |
|-------|----------|---------|
| No `next/image` usage | Medium | Raw `<img>` tags miss automatic WebP conversion, responsive srcset, lazy loading, and blur placeholders. |
| Framer Motion full bundle | Low | ~32 KB gzipped for two simple animations (float + spring entrance). Acceptable for now. |
| Noise SVG data URI duplicated | Low | Same inline SVG defined in `globals.css`, `CollageHero.tsx`, and `PaperSection.tsx`. |
| No favicon | Low | Browser shows generic tab icon. |

### 6. Content

| Issue | Severity | Details |
|-------|----------|---------|
| Empty Twitch audit data | High | `twitch.audit.json` has empty `panels`, `socials`, `supportLinks`, `shoutouts`. The about page renders a single fallback card. |
| Bio is placeholder | Medium | "Welcome to my channel!" — generic, not personal. |
| Support page has "placeholder" text | Medium | "Donate → streamlabs.com (placeholder)" visible to users. |

---

## Implementation Plan

| Step | Files | Est. Time | Rollback |
|------|-------|-----------|----------|
| 1. Darken `clay` token | `tokens.ts`, `tailwind.config.ts` | 5 min | Revert single color value |
| 2. Add nav backgrounds | `StickerNav.tsx`, `globals.css` | 10 min | Remove added background styles |
| 3. Fix heading hierarchy | `about/page.tsx`, `schedule/page.tsx`, `shoutout/page.tsx` | 5 min | Change h2 back to h3 |
| 4. Skip-to-content + meta | `layout.tsx`, `globals.css` | 10 min | Remove skip link element + CSS |
| 5. Load Fredoka bold | `layout.tsx` | 2 min | Remove weight from array |
| 6. PaperSection border-radius | `PaperSection.tsx` | 3 min | Remove borderRadius line |
| 7. Improve empty states | `about/page.tsx` | 15 min | Revert component changes |
| 8. Improve hero placeholder | `CollageHero.tsx` | 10 min | Revert fallback div |
| **Total** | | **~60 min** | |

---

## Applied Changes — File-by-File

### 1. `packages/ui/src/tokens.ts` — Darken clay
```diff
- clay: '#A0522D',
+ clay: '#6B3A1F',
```

### 2. `apps/web/tailwind.config.ts` + `apps/mobile/tailwind.config.js` — Match clay
```diff
- clay: "#A0522D",
+ clay: "#6B3A1F",
```

### 3. `packages/ui/src/StickerNav.tsx` — Frosted nav backdrop
Added to both desktop and mobile nav containers:
```css
background-color: rgba(212, 184, 150, 0.7);   /* 0.85 on mobile */
backdrop-filter: blur(10px);
-webkit-backdrop-filter: blur(10px);
border-right: 2px solid rgba(26, 18, 8, 0.1); /* border-top on mobile */
```
Also differentiated `aria-label`: "Main navigation" (desktop) vs "Mobile navigation" (mobile).

### 4. `apps/web/app/about/page.tsx` — Heading hierarchy + empty states
- `<h3>` → `<h2>` for panel titles.
- Added `font-semibold` to headings now that Fredoka 600/700 is loaded.
- When `panels` is empty, shows two placeholder cards ("About the Stream" + "Community") instead of one generic card.
- Social buttons: when `socials` is empty, shows both Twitch and Discord fallbacks instead of just Twitch.
- Social buttons: added press/hover animation (shadow shift + translate).
- Increased vertical gap from `gap-8 py-8` to `gap-10 py-10` for breathing room.
- Added `sm:px-6` for slightly wider padding on small tablets.
- Body text uses `text-inkDark/80` for softer secondary text.

### 5. `apps/web/app/schedule/page.tsx` + `apps/web/app/shoutout/page.tsx` — Heading hierarchy
- `<h3>` → `<h2>` for card titles (day names, shoutout names).

### 6. `apps/web/app/layout.tsx` — A11y + SEO + font weights
- Fredoka now loads weights `["400", "600", "700"]` for bolder headings.
- Meta description updated to a real sentence.
- Skip-to-content link added (screen-reader only, visible on focus, z-60).
- `<main>` gets `id="main-content"` as the skip target.

### 7. `packages/ui/src/PaperSection.tsx` — Border radius + padding
- Non-torn sections get `border-radius: 12px` and a subtle `2px solid rgba(26,18,8,0.08)` border.
- Torn sections get extra vertical padding (`2.5rem 2rem`) to compensate for the clip-path eating into edges.

### 8. `packages/ui/src/CollageHero.tsx` — Better placeholder
- Fallback now shows a styled card with a star icon and "JACKYPOOWOO" text.
- Uses `cardboard.light` background with `inkDark` border and box-shadow for the sticker aesthetic.
- Added explicit `width`/`height` attributes to the `<img>` to reduce CLS.

### 9. `apps/web/app/support/page.tsx` — Remove placeholder text
- "Donate → streamlabs.com (placeholder)" → "Donate via Streamlabs" with a "Link coming soon" note.

---

## PR Description (copy-paste ready)

> **Audit & clean up site visuals**
>
> Fixes WCAG AA contrast failure on link color (`clay` #A0522D → #6B3A1F).
> Adds frosted backdrop to nav sidebar/bottom bar so stickers don't float over content.
> Corrects heading hierarchy (h1→h2→h3) across pages and adds a skip-to-content link.
> Polishes empty-state fallbacks and hero placeholder for a cleaner first impression.
