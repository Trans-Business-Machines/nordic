# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A single-page marketing/booking site for "The Nordic Loft" (a Karen, Nairobi property listing), built with Next.js App Router, React 19, Tailwind CSS v4, and shadcn/ui (radix-vega style, Phosphor icons).

## Commands

```bash
npm run dev         # start dev server
npm run build        # production build
npm run start        # serve production build
npm run lint         # eslint (flat config, eslint-config-next)
npm run format        # prettier --write on **/*.{ts,tsx}
npm run typecheck      # tsc --noEmit
```

There is no test runner configured in this repo.

To add a new shadcn/ui component:
```bash
npx shadcn@latest add <component>
```
This places generated primitives in `components/ui/`.

## Architecture

This is a **single route** app (`app/page.tsx`) composed of stacked full-width `<section>` components rendered in order inside `app/layout.tsx` → `app/page.tsx`: Navbar, HeroSection, AboutSection, LocationSection, HouseRulesSection, ListingsSection (wrapped in `Suspense`), ContactSection, AttractionsSection, Footer. Each section owns an `id` (e.g. `#listings`, `#about`) that the navbar scrolls to and highlights via `hooks/useActiveSection.ts` (IntersectionObserver-based), driven by the `links` array in `lib/utils.ts`.

### Data flow: units/listings

- `hooks/useUnits.ts` fetches from `NEXT_PUBLIC_UNITS_API_URL` (an external Supabase-backed API, not part of this repo) via SWR, with `type`/`sort` query params built from `UnitFilters`.
- `components/listings-section.tsx` owns the `type`/`sort` filter state and currency selector, and passes filters down to `components/unit-cards.tsx` → `components/unit-card.tsx`.
- Types for the API shape (`Unit`, `Property`, `Media`, `Pricing`, `UnitStatus`, `PricingDuration`) live in `lib/types.ts`.

### Currency & pricing

- `components/providers/currency-provider.tsx` holds the selected `Currency` ("USD" | "KES") in React context, persisted to `localStorage` under `preferred-currency`.
- `hooks/useCurrency.ts` converts prices between KES (the API's base currency) and USD using a fixed rate from `NEXT_PUBLIC_USD_TO_KES_RATE` (default 130) — no live exchange rate lookups. It exposes `formatPrice` / `formatDiscountedPrice` helpers; prices from the API are displayed as-is, with no VAT applied (VAT is calculated upstream by the backend, not this app).
- Prefer these hook-provided formatters over the static `formatPrice` helper in `lib/utils.ts` when currency-awareness is needed; the `lib/utils.ts` version is KES-only.

### Providers

`app/layout.tsx` wraps the app in `ThemeProvider` (next-themes, class-based dark mode, `d` keyboard shortcut to toggle — see `components/providers/theme-provider.tsx`) then `CurrencyProvider`. Both providers were recently moved from `components/*.tsx` into `components/providers/*.tsx` — always import them from the `providers/` subpath.

### Styling

- Tailwind v4 with CSS-based config (no `tailwind.config.*`); design tokens and custom brand colors (`navy-azul`, `porcelain`, `charcoal`, `charcoal-light`, `iron`, `azul`, `signalblue`, etc.) are defined as CSS variables in `app/globals.css` under `@theme`/`:root`, with dark-mode overrides. Use these brand tokens (e.g. `bg-porcelain dark:bg-navy-azul`) rather than raw Tailwind grays for section backgrounds/text to stay consistent with existing sections.
- `cn()` in `lib/utils.ts` (clsx + tailwind-merge) is the standard classname helper; also used as a `prettier-plugin-tailwindcss` sort function alongside `cva`.
- Prettier config: no semicolons, double quotes, 2-space tabs, 80 print width — run `npm run format` before committing.

### Images

`next.config.ts` allows remote images only from two Supabase storage hostnames, with `unoptimized: true`. Local static images live in `public/images/`.

### Path aliases

`@/*` maps to the repo root (see `tsconfig.json` / `components.json`). shadcn aliases: `@/components`, `@/components/ui`, `@/lib`, `@/hooks`, `@/lib/utils`.
