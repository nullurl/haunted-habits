# Requirements — Haunted Habits

Built for the Kiroween 2026 hackathon (Costume Contest category): a habit tracker
with a polished, haunting UI. Single static app, no backend, no build step.

## User stories

### US-1 — Add a custom habit
- **As a** user, **I want** to add a habit with a name and a spooky icon, **so that**
  I can track anything I care about.
- **Acceptance:** name is required (max 60 chars); one of 8 icons is selected;
  the new habit appears immediately with 0 streak.

### US-2 — Check off habits per day
- **As a** user, **I want** to mark a habit done for today with one tap, **so that**
  checking in takes seconds.
- **Acceptance:** "Done today" toggles; the same tap undoes it; any day in the
  current week (Mon–Sun) can be toggled from the week grid; future days are locked.

### US-3 — Streaks
- **As a** user, **I want** to see my current streak and best streak per habit,
  **so that** I stay motivated.
- **Acceptance:** current streak counts consecutive done days ending today, or
  yesterday if today is not done yet; a missed day breaks the run; best streak is
  the longest run in the last 366 days.

### US-4 — Weekly progress view
- **As a** user, **I want** a weekly overview, **so that** I can see how the whole
  week is going at a glance.
- **Acceptance:** a Mon–Sun grid per habit; an overall week completion bar and
  percentage; header stats for done-today, best streak, and total check-ins.

### US-5 — Persistence
- **As a** user, **I want** my data to survive a reload, **so that** I don't lose
  progress.
- **Acceptance:** all state lives in `localStorage` under `haunted-habits-v1`;
  first visit seeds 3 sample habits; reload restores everything.

### US-6 — Spooky, usable UI
- **As a** user, **I want** a dark Halloween look that is still readable and usable,
  **so that** the theme is fun, not a gimmick.
- **Acceptance:** hand-built CSS only, no copyrighted images/music/trademarks;
  all icons are original inline SVGs; works on mobile widths (responsive layout).

## Non-goals
- No accounts, no server, no sync, no notifications, no analytics.
- No external assets (fonts, images, CDNs) — the app must run offline from any static host.
