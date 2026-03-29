# koelnr/apps/web

The public-facing marketing and portfolio site for Koelnr, built with Next.js.

Live at [koelnr.com](https://koelnr.com).

## What's on the site

A single-page landing experience built around Koelnr's venture studio identity:

- **Hero** — studio positioning and primary CTAs
- **Trust Strip** — key stats (active ventures, cities, operating model)
- **What We Build** — the three business categories Koelnr focuses on
- **Ventures** — current portfolio with status (live / building / stealth)
- **How We Build** — five-step process from spotting gaps to scaling
- **Philosophy** — the operating credo behind every venture
- **CTA + Footer** — contact and navigation

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) with React 19
- [Tailwind CSS](https://tailwindcss.com) v4
- [GSAP](https://gsap.com) with ScrollTrigger for scroll animations
- [shadcn/ui](https://ui.shadcn.com) base components
- TypeScript (strict)

## Architecture

All site content lives in `src/config/` as typed TypeScript objects. Components are purely presentational and read from config — updating copy, stats, or venture details only requires editing config files.

```
src/
├── app/            # Next.js App Router (page, layout)
├── components/
│   ├── layout/     # Navbar, Footer
│   ├── sections/   # One component per page section
│   └── shared/     # Container, SectionHeader, GSAPReveal
├── config/         # All site content (site, homepage, navigation, socials, contact)
└── types/          # TypeScript interfaces for config shapes
```

## Getting Started

```bash
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000).

To run from the monorepo root:

```bash
bun run dev --filter=web
```
