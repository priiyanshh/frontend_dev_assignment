# Solve Ease — Frontend Developer Intern Assignment (Priyansh Gupta)

This repository contains my submission for the Solve Ease Frontend Intern assignment. The work focuses on UI polish, responsiveness, accessibility, performance improvements, a small state management example, and component tests.

## Tech Stack
- Next.js (App Router) + TypeScript
- Tailwind CSS (Next 15 compatible via `@tailwindcss/postcss`)
- Zustand (lightweight state for theme toggle)
- Jest + React Testing Library (component tests)

## Requirements
- Node.js 18.x or 20.x
- npm

## Getting Started
```bash
npm install
npm run dev
# open http://localhost:3000
```

## Build & Start
```bash
npm run build
npm start
```

## Tests
```bash
npm test
```

---

## What I Implemented (mapped to the assignment tasks)

### 1) Fix Cards Layout & Responsiveness
- Improved the workers grid layout to a responsive 1/2/3-column grid across mobile/tablet/desktop.
- Card UI: consistent spacing, clear hierarchy, better contrast, image containment, and hover elevation for affordance.

### 2) Add Navbar (Sticky)
- Implemented a sticky, responsive `Navbar` with:
  - Landmark semantics (`header`, `nav role="navigation" aria-label="Primary"`).
  - Desktop links and a mobile hamburger menu.
  - Proper a11y attributes for the toggle (`aria-expanded`, `aria-controls`).

### 3) Optimize Page Load & Performance
- Image optimization with Next `Image`:
  - Configured remote domains (`images.unsplash.com`, `randomuser.me`).
  - Added `sizes` for responsive loading and selective `priority` for above-the-fold items.
- Dynamic import (code-splitting) for a non-critical `Chart` component (lazy-loaded with a skeleton).
- Memoization (`useMemo`) for filtered/sorted worker lists to avoid unnecessary re-renders.
- Skeleton/placeholder shown for dynamically imported content and polite live region for async data.

### 4) Implement Pagination
- Not implemented due to focusing time on accessibility, performance, testing, and state management (as prioritized in the brief). Can be added with client-side pagination (stateful page index + slice) or server-side params.

### 5) Service Filters
- Not implemented for the same reason as pagination. Can be added via controlled inputs (price range and service type) combined with memoized filtering and pagination.

### 6) Bug Fixes
- Tailwind with Next 15 (Turbopack) fix:
  - PostCSS config updated to use `@tailwindcss/postcss`.
  - Global CSS uses `@import "tailwindcss";` (Tailwind v4+ style).
- Next Image configuration:
  - Switched to `images.remotePatterns` and also listed `domains`.
- Removed duplicate data load call in `page.tsx` effect.
- Added better contrast on secondary text (`text-gray-700`).
- Resolved JSX/test transform issues by using the Next.js Jest preset; added `jest-environment-jsdom`.

### 7) API Integration
- As per instructions, the existing client import from `workers.json` is retained.
- API route (`/api/workers`) not added in this version to keep the focus on UI/a11y/perf/tests. If needed, the next step would be:
  - Add `src/app/api/workers/route.ts` to serve `workers.json`.
  - Fetch via `fetch('/api/workers')` with loading/error states and basic caching.
  - Keep original import commented (as instructed).

---

## Accessibility Highlights
- Semantic landmarks: `header`, `nav`, `main`, proper heading order (`h1` then `h2`).
- Skip link: “Skip to content” points to `#content` on `<main id="content">`.
- Mobile hamburger button uses `aria-label`, `aria-expanded`, and `aria-controls`.
- Focus-visible rings added for keyboard users.
- Live region (`aria-live="polite"`) and `aria-busy` on grid while data is loading.
- Sufficient contrast on key text.

## Performance Highlights
- Next `Image` everywhere (no `<img>`), with responsive `sizes` and selective `priority`.
- Code-splitting via `next/dynamic` for a secondary section (`Chart`), with a lightweight skeleton fallback.
- Memoized worker list transformations with `useMemo`.

## State Management (Zustand)
- Minimal `useThemeStore` with a `toggle()` action.
- `ThemeSync` client component syncs theme to `document.body` classes and `localStorage` for persistence.

## Testing (Jest + React Testing Library)
- Configured Jest with `next/jest` preset and `jest-environment-jsdom`.
- Component tests for `Navbar`:
  - Renders brand and links.
  - Toggles mobile menu via hamburger.
- `moduleNameMapper` handles `@/` alias; CSS is mapped via `identity-obj-proxy`.

---

## Project Structure (key files)

src/
app/
layout.tsx # Global layout, fonts, globals.css, ThemeSync, skip link
page.tsx # Workers grid + Analytics (Chart lazy-loaded)
globals.css # Tailwind import
components/
Navbar.tsx # Sticky, accessible, responsive navigation
Chart.tsx # Lazy-loaded secondary component
ThemeSync.tsx # Sync Zustand theme to body classes
tests/Navbar.test.tsx
store/
useThemeStore.ts # Zustand store for theme
types/
workers.ts # WorkerType definition
public/
screenshots/
workers.json
jest.config.js
jest.setup.ts
next.config.ts
postcss.config.mjs
README.md

## Image Optimization Configuration
- `next.config.ts` allows:
  - `images.unsplash.com`
  - `randomuser.me` (including `/api/portraits/**`)
- This enables external worker images to load via Next `Image`.

## Screenshots
- Add screenshots to the `screenshots/` folder:
  - `screenshots/home-desktop1.png`
  - `screenshots/home-desktop2.png`

- These are referenced in this README:
  - Desktop: `./screenshots/home-desktop1.png`
  - Desktop: `./screenshots/home-desktop2.png`
  - Analytics: `./screenshots/analytics.png`

## Branch & Visibility
- Branch name: `assignment/priyansh-gupta`
- Ensure the repository is public for review.

## How Reviewers Can Run
- Install dependencies, run dev, build, start, and tests:
```bash
npm install
npm run dev
npm run build
npm start
npm test
```

## Notes / Trade-offs
- Prioritized accessibility, performance, responsiveness, code quality, and tests within the time window.
- Pagination and filters are straightforward next steps if needed (state + memoization + UI controls).
- API route can replace `workers.json` import; original logic will be commented for comparison as per instructions.
