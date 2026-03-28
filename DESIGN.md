# Design System — First Year Dad

## Product Context
- **What this is:** A mobile web app built exclusively for dads navigating their baby's first year — week-by-week content, milestone tracking, and shareable cards. Not a "parents" app. Built for dads specifically.
- **Who it's for:** Dads who want to be seen as engaged. They found this themselves. The core product moment: "week 14 with Owen." — his baby's name, his week, centered on him.
- **Space/industry:** Parenting / baby tracking. Competing with Huckleberry, Ovia, What to Expect — all of which are effectively mom apps.
- **Project type:** Mobile-first progressive web app (Next.js 15, App Router)

## Aesthetic Direction
- **Direction:** Editorial Utility
- **Decoration level:** Minimal — typography and spacing do the work. No illustration, no mascots, no decorative shapes.
- **Mood:** Warm editorial type on dark industrial canvas. Like reading The Athletic's dark mode, not using a baby tracker. Deliberate. Still. A little cinematic. This dad reads. He has taste. He didn't expect to feel this much about a 14-week-old and he's still processing it.
- **What it is NOT:** Pastel, rounded, nurturing, illustrated, anxiety-relief. Every other app in this category codes as a mom app. This one doesn't.
- **Reference products:** The Athletic (dark editorial), Strava (dark, adult, data-forward), Robinhood (dark, clean, left-aligned)
- **EUREKA insight:** Parenting apps are anxiety-relief products — their design language says "we see your pain." First Year Dad is an identity product — it says "we see who you are." These require completely different aesthetic registers.

## Typography

- **Display / Hero:** Instrument Serif (Google Fonts)
  - Used exclusively for the recognition moment: "week 14 with Owen." and milestone names on share cards
  - Warm literary serif — no other app in this category uses display serifs. It signals: this moment matters.
  - The "with Owen." line is always italic and muted — the dad's name gets the full weight
  - Never used for UI chrome, buttons, or navigation

- **Body / UI:** Geist (Vercel, loaded via `next/font/local` from `geist` npm package)
  - Week card content, buttons, navigation, forms, all functional text
  - Clean, designed by Vercel, not Inter. Strong mobile rendering.
  - Weights: 400 (body), 500 (emphasis, buttons), 600 (headings)
  - Fallback stack: `'DM Sans', -apple-system, sans-serif`

- **Data / Labels:** Geist Mono (pairs naturally with Geist)
  - Week numbers, timestamps, section eyebrows, the wordmark ("first year dad"), milestone dates
  - Signals precision and specificity — "14 weeks, 2 days" not "almost 4 months"
  - Always uppercase + letter-spacing: 0.12em for headers; sentence case for timestamps
  - Fallback stack: `'JetBrains Mono', monospace`

- **Loading:**
  ```js
  // app/layout.tsx
  import { GeistSans } from 'geist/font/sans'
  import { GeistMono } from 'geist/font/mono'
  // Instrument Serif via Google Fonts link tag in layout head
  ```

- **Scale (mobile-first):**
  | Role | Size | Weight | Font |
  |------|------|--------|------|
  | Hero display | 44–48px | 400 | Instrument Serif |
  | Share card display | 24–28px | 400 | Instrument Serif |
  | Section heading | 18px | 600 | Geist |
  | Body | 15–16px | 400 | Geist |
  | UI / buttons | 14px | 500 | Geist |
  | Small / captions | 12–13px | 400 | Geist |
  | Eyebrows / labels | 9–10px | 400/500 | Geist Mono |
  | Timestamps | 11px | 400 | Geist Mono |

## Color

- **Approach:** Restrained — one accent, warm neutrals, color is rare and meaningful

```css
:root {
  --bg:           #111315;  /* Matte carbon — not cold black, warm undertone */
  --surface:      #1A1D20;  /* Card surface — lifts off bg */
  --surface-2:    #242228;  /* Elevated elements — inputs, share card interior */
  --text-primary: #F2EDE6;  /* Warm bone — not pure white */
  --text-muted:   #7A7572;  /* Warm gray — secondary info, muted type */
  --accent:       #C8903A;  /* Amber / brass — the only color in the system */
  --accent-dim:   rgba(200, 144, 58, 0.13); /* Tinted chip backgrounds */
  --rule:         #2B2E32;  /* Dividers, input borders, card borders */
  --success:      #6B8F6A;  /* Muted sage — milestone saved confirmation */
  --danger:       #C46057;  /* Error states, destructive actions */
}
```

- **Accent rationale:** #C8903A is amber/brass — the color of a good bourbon, of brass hardware, of something that lasts. It's used sparingly: the arrow on tips, the selected chip outline, the upgrade CTA. One element per screen maximum. Never as background.
- **Why dark-first:** This dad is up at 2am more than he expected. A white-screaming app during a 3am feed is a small violence. Dark-first is a functional choice that communicates: we know what your nights look like.
- **Why warm tones:** Cold blacks (#000000) read as tech/sterile. Warm carbon (#111315) reads as intentional, premium, like a leather notebook.

- **Dark mode:** This IS the dark mode. It's the primary experience.
- **Light mode:** Not in v1. If added, invert to: bg #F5F2ED, surface #FFFFFF, text-primary #1A1915, text-muted #6B6865, accent #B87B2A. The phone screens always stay dark — this is an app, not a document.

- **Semantic colors:**
  - Success: #6B8F6A (muted sage — milestone saved, upload complete)
  - Danger: #C46057 (muted red — form error, upload fail)
  - Info: use --text-muted, not a distinct color

## Spacing

- **Base unit:** 8px
- **Density:** Comfortable (mobile-first, thumb-navigable)
- **Scale:**
  | Token | Value |
  |-------|-------|
  | 2xs | 2px |
  | xs | 4px |
  | sm | 8px |
  | md | 16px |
  | lg | 24px |
  | xl | 32px |
  | 2xl | 48px |
  | 3xl | 64px |

- **Screen padding:** 16px horizontal on mobile (never less)
- **Between major sections:** 20–24px
- **Card internal padding:** 14–16px

## Layout

- **Approach:** Grid-disciplined, left-aligned throughout
- **Critical rule:** Never center everything. Left-alignment signals editorial gravity and makes the "week 14 with Owen." moment read like a book, not a notification. Centering weakens the hero moment and makes the app feel generic.
- **Max content width:** 430px (phone-sized — this is a mobile app first)
- **Grid:** 4-col on mobile, 8-col on tablet (if tablet view added)
- **Border radius:**
  | Element | Radius |
  |---------|--------|
  | Small (inputs, tags) | 4px |
  | Medium (buttons, form fields) | 8px |
  | Cards | 12px |
  | Bottom sheets | 20px top-only |
  | Chips / pills | 9999px |
  | Phone frame (reference) | 44px |
- **Nav:** Bottom navigation, 4 tabs. Never top-tab on mobile.
- **Composition rule:** The hero breathes. The home screen's top half (week hero) has generous vertical space. Below the fold tightens. Density is deliberate, not accidental.

## Motion

- **Approach:** Minimal-functional — only transitions that aid comprehension
- **Easing:**
  - Enter: `cubic-bezier(0.0, 0.0, 0.2, 1)` (ease-out) — things arriving
  - Exit: `cubic-bezier(0.4, 0.0, 1, 1)` (ease-in) — things leaving
  - Move: `cubic-bezier(0.4, 0.0, 0.2, 1)` (ease-in-out) — things repositioning
- **Durations:**
  | Name | Range | Use |
  |------|-------|-----|
  | Micro | 50–100ms | State changes (toggle, chip select) |
  | Short | 150–200ms | Fade in/out |
  | Medium | 250–350ms | Route transitions |
  | Sheet | 300–400ms | Bottom sheet slide-up |
- **No bounce. No spring physics. No wiggle.** Motion is weighty, not playful.
- **Bottom sheet:** `translateY` from 100% to 0, `ease-out`, 300ms
- **Route change:** Fade opacity 0→1, `ease-out`, 200ms

## Decisions Log

| Date | Decision | Rationale |
|------|----------|-----------|
| 2026-03-27 | Dark-first, warm carbon background | This dad is up at 2am. Dark is functional + signals we know his nights. Warm undertone avoids cold-tech read. |
| 2026-03-27 | Instrument Serif for hero display | No parenting app uses display serifs. Creates recognition moment that reads as inscribed, not pinged. |
| 2026-03-27 | Geist as body font | Clean, not Inter, designed by Vercel (aligns with deployment stack), strong mobile rendering. |
| 2026-03-27 | #C8903A amber/brass accent | Warm, not blue. One accent in the system. Brass/bourbon register — something that lasts. |
| 2026-03-27 | Left-aligned throughout | Centering weakens the hero moment. Editorial left-alignment makes "week 14 with Owen." feel like a book, not an alert. |
| 2026-03-27 | Zero illustration policy | Every parenting app has mascots/characters. They code the product as "for children." Zero illustration treats the dad as an adult. |
| 2026-03-27 | No progress bars or completion %s | Gamification turns fatherhood into a productivity system. Replace with moments, not metrics. |
| 2026-03-27 | Initial design system created | Created by /design-consultation. Research: Huckleberry category confirmed pastels, rounded, nurturing tone. EUREKA: Parenting apps = anxiety-relief products. First Year Dad = identity product. Opposite design register required. |
