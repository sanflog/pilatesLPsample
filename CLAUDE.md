# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Landing page for a machine Pilates studio in Tokyo targeting first-time visitors — specifically women in their late 20s–30s who work desk jobs and are concerned about posture, shoulder stiffness, and lack of exercise.

Primary conversion goal: trial lesson bookings via LINE.

## Tech Stack

- **Framework**: Next.js 14, App Router, SSG (`output: 'export'`)
- **Styling**: CSS Modules (no Tailwind)
- **Font**: Noto Sans JP via Google Fonts
- **Booking**: LINE official account URL (external link, no backend)

## Commands

```bash
npm run dev    # development server at localhost:3000
npm run build  # static export to out/
```

## Page Structure

Sections in order (all in `src/app/page.tsx`):

1. **Hero** — full-viewport first view
2. **Concerns** — 3 common issues (posture, shoulder pain, lack of exercise)
3. **TrialBenefits** — what you learn from a trial session
4. **Mid-page CTA** — standalone `CTAButton` with "LINEで空き状況を確認する"
5. **StudioFeatures** — studio highlights
6. **Pricing** — trial lesson pricing
7. **TrialFlow** — step-by-step booking flow
8. **FAQ** — accordion FAQ
9. **BookingCTA** — final CTA section

## CTA Guidelines

- Primary reservation channel: LINE
- Button labels must be action-specific: "LINEで体験予約する" / "LINEで空き状況を確認する"
- CTA placement: immediately below the hero, mid-page, and just before the booking CTA section
- LINE URL and all studio constants live in `src/lib/constants.ts`

## Design Tokens

All CSS variables are defined in `src/app/globals.css`:

```css
--color-primary: #c9a4a4;   /* soft rose */
--color-accent:  #e8d5c4;   /* warm beige */
--color-bg:      #faf9f7;   /* off-white */
--color-text:    #3d3535;   /* dark brown */
--color-line:    #06c755;   /* LINE green */
```

## Component Conventions

- Each component lives in its own directory: `ComponentName/index.tsx` + `ComponentName.module.css`
- Sections: `src/components/sections/`
- Shared UI: `src/components/ui/` (`CTAButton`, `SectionTitle`)

## Design & Copy Tone

- Visual: clean, soft, reassuring — targeted at women
- Copy: friendly and calm, never high-pressure; plain language for first-timers
