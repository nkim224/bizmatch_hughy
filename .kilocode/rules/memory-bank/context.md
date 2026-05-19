# Context — Current State

## Project: BizMatch (session: 2026-05-19)

BizMatch is a 15–20 question web quiz generating 3 personalized business ideas
for first-time entrepreneurs (ages 16–25).

## What Was Built This Session

| Area | What |
|------|------|
| Design | Tailwind v4 `@theme` custom colors — matte blue `#435B77`, yellow-accent `#D4A746`, beige `#F7F1E8` |
| Home | `src/app/page.tsx` — tool-bubble nav, auth buttons, hero, 4-card grid |
| Auth | `src/app/auth/signup/page.tsx` — create account + info-entry modal |
| Quiz | `src/app/bizmatch/[id]/page.tsx` — 14 Q branching, localStorage, AI delay |
| Results | `src/app/bizmatch/results/page.tsx` — 3 ideas, reset/custom CTAs |
| Quiz data | `src/lib/bizmatch-data.ts` — question defs, state machine, mock AI |
| UI components | Button, ProgressBar, Header (navigation) |
| Placeholders | internships, jobs, academic pages |
| Git | Committed `dc79132`, pushed to remote |
| Build | `next build` passes — 10 routes (0 static + 1 dynamic) |
| Lint | Zero errors, zero warnings |
| Typecheck | Zero errors |

## Routes

| Route | Type | Notes |
|-------|------|-------|
| `/` | Static | Home |
| `/bizmatch` | Static | Entry |
| `/bizmatch/[id]` | **Dynamic** | Question page, client-side route |
| `/bizmatch/results` | Static | Results |
| `/auth/signup` | Static | Signup + modal |
| `/internships` | Static | Placeholder |
| `/jobs` | Static | Placeholder |
| `/academic` | Static | Placeholder |

## Key Technical Decisions

- **Client-side routing**: `[id]` uses `useState` + `window.location.pathname` for id extraction
- **localStorage**: `bizmatchAnswers` key persists quiz state across refreshes
- **Mock AI**: `generateMockIdeas()` reads answers and crafts adaptive idea titles/descriptions
- **Build**: `next build` passes with `bun run build` (Next.js 16 + Turbopack)
- **Worktree note**: directive not used in this session


## Change — Optional Auth (commit 71a5d54, 2026-05-19)

Auth is now entirely optional. The home page (`/`) is always the default
landing; no page redirects to a sign-up or login view.

| File | Change |
|------|--------|
| `src/app/page.tsx` | Rewrote: BizMatch primary CTA shown first; auth opens inline modal (not a separate route) |
| `src/components/navigation/Header.tsx` | Added optional `onAuthClick?: (mode) => void` prop; Log In / Sign Up buttons fire the callback instead of a hard link |
| `src/app/auth/signup/page.tsx` | Standalone page: login step → optional profile step; every step offers Skip / Continue without account → `/` |

Users who skip auth land back on `/` and can freely complete BizMatch,
browse internships, jobs, and academic placeholders without creating an
account. Authenticated users still get to `/auth/signup` for full profile
setup (resume upload or manual entry).
