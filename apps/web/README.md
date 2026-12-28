# apps/web

The koelnr website: Next.js 16 (App Router), React 19, Tailwind CSS v4, TypeScript.

```bash
pnpm dev
pnpm --filter web build && pnpm --filter web start
```

## Where things are

- `src/config/`: all wording and content. `examples.ts` holds what is specific to India.
- `src/app/globals.css`: colours, type and the `px-page` side spacing.
- `src/components/`: header, footer, logo, "needs a person" marker, form field, button classes.
- `src/app/layout.tsx` provides `<main>`, so pages don't add their own.

## Rules

- Headings are lowercased by CSS. Never type content in lowercase.
- Red marks only what a person decides, or a form field that needs fixing.
- Geist comes from `geist/css/sans.css`, not the framework's font loader.
- `three` is pinned to 0.147.0: the approved look depends on its lighting.
