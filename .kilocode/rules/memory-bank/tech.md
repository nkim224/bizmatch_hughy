# Tech Stack

## Frameworks & Languages
- **Framework**: Next.js 16 (App Router) + React 19
- **Language**: TypeScript 5.9
- **Styling**: Tailwind CSS v4 (CSS-first `@theme` config in `globals.css`)
- **Package manager**: Bun

## Key Dependencies
- `react` ^19.2.3
- `next` ^16.1.3
- `typescript` ^5.9.3
- `tailwindcss` ^4.1.17
- `eslint` ^9.39.1 + `eslint-config-next` ^16.0.0

## Project Config
- `next.config.ts` — minimal defaults
- `postcss.config.mjs` — Tailwind v4 PostCSS plugin
- `eslint.config.mjs` — flat config, React + Next plugins
- `tsconfig.json` — strict mode, path alias `@/* → ./src/*`
- `next-env.d.ts` — auto-generated TS types for Next.js

## Color Palette (globals.css @theme)
- `--color-primary`: #435B77 (matte blue)
- `--color-primary-dark`: #33485E
- `--color-accent`: #D4A746 (yellow/beige)
- `--color-bg-beige`: #F7F1E8
- `--color-bg-card`: #EFE6D6
- `--color-text`: #2C2C2C
- `--color-text-muted`: #6B6B6B

## Commands
- `bun install` — install deps
- `bun run dev` — dev server (auto-managed in sandbox)
- `bun run build` — production build
- `bun lint` — ESLint (0 errors)
- `bun typecheck` — `tsc --noEmit` (0 errors)
