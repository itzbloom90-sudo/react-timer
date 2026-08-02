# React Timer

A full productivity timer suite built with React, TypeScript, and Vite — developed test-first (TDD) for all core timing logic.

## Features
- **Timer** — Focus / Short Break / Long Break modes, animated circular progress, editable goal label, presets panel, today's focus breakdown (donut chart), recent sessions, and today's tasks — all on one dashboard, matching the reference design.
- **Stopwatch** — count-up timer with lap recording.
- **Pomodoro** — auto-cycling focus/break rounds (long break every 4th round).
- **Countdown** — count down to any custom date/event.
- **World Clock** — live-updating clocks for any combination of cities.
- **Tasks** — full task manager (add, complete, delete).
- **Analytics** — weekly focus totals, session counts, and a 7-day bar chart.
- **Settings** — set your name (shown as your avatar initial in the top bar — blank until you set it), manage custom presets, clear local data.
- A smooth, live `<canvas>`-based animated background (driven by `requestAnimationFrame`, not CSS) that stays performant regardless of window size.
- All data (tasks, sessions, presets, your name) is stored locally via `localStorage` — nothing leaves your device.

## Test-Driven Development

The core logic was written test-first with **Vitest** + **React Testing Library**:
- `src/hooks/useCountdown.test.ts` — countdown start/pause/reset/complete behavior
- `src/hooks/useStopwatch.test.ts` — stopwatch counting and lap recording
- `src/hooks/useLocalStorage.test.ts` — persistence behavior
- `src/context/appReducer.test.ts` — all state transitions (tasks, sessions, presets)
- `src/utils/sessions.test.ts` — pure date/formatting helper functions
- `src/components/TopBar.test.tsx` — the empty-avatar-until-named behavior

Run the test suite:
```bash
npm test
```
or in watch mode while developing:
```bash
npm run test:watch
```

## Getting Started

```bash
npm i
npm run dev
```

Then visit `http://localhost:5173/react-timer/` (note the `/react-timer/` path — see below).

## Why the URL has `/react-timer/` in it

`vite.config.ts` sets `base: "/react-timer/"` so the app works correctly once deployed to GitHub Pages under a repo of that name. This is expected locally too.

## Deploying to GitHub Pages

1. Create a GitHub repo named exactly **`react-timer`** (must match the `base` in `vite.config.ts`), or update `base` to match whatever you name it.
2. Push your code:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - React Timer"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/react-timer.git
   git push -u origin main
   ```
3. Build and deploy:
   ```bash
   npm run build
   npm run deploy
   ```
4. In the repo → Settings → Pages → Source: Deploy from a branch → Branch: `gh-pages` → `/ (root)`.
5. Live at: `https://YOUR-USERNAME.github.io/react-timer/`
