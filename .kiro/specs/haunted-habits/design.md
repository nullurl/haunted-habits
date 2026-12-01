# Design — Haunted Habits

## Architecture
Single static page, three files, zero dependencies, zero build step:

| File | Role |
| --- | --- |
| `index.html` | Structure + semantic markup; a `<template>` for habit cards |
| `styles.css` | All visuals: dark palette, drifting CSS fog, glowing moon |
| `app.js` | All logic in one IIFE; state → localStorage → render |

Any static host serves it (GitHub Pages, Netlify, a USB stick).

## State model
```js
state = {
  habits: [
    {
      id: string,            // uid()
      name: string,
      icon: 'ghost' | 'pumpkin' | 'moon' | 'bat' | 'candle' | 'spider' | 'skull' | 'potion',
      createdAt: 'YYYY-MM-DD',
      completions: { 'YYYY-MM-DD': true, ... }   // sparse map, only done days stored
    }
  ]
}
```
Stored as JSON in localStorage key `haunted-habits-v1`.

## Key decisions
- **Local dates, not UTC.** Dates are local-time `YYYY-MM-DD` strings so a streak
  never shifts when the user travels or when the browser is in another timezone.
- **Sparse completions map.** Only done days are stored; absence means "not done".
  Keeps storage tiny and makes streak scans trivial.
- **Week starts Monday.** The week grid is Mon–Sun of the current week; future
  cells are rendered disabled.
- **Streak rule.** Current streak counts back from today; if today is not done
  yet, it counts back from yesterday (so an in-progress day never shows a broken
  streak). Best streak scans at most 366 days back.
- **Render is a full re-render.** State changes call `render()`, which rebuilds
  header, stats, and habit list from state. Simple, predictable, fast at this scale.
- **Icons are inline SVG.** Eight original, hand-drawn glyphs — no icon fonts,
  no image files, no licensing questions.

## Visual design
- Palette: near-black violet background (`#0d0714`), pumpkin orange accent
  (`#ff7a1a`), ectoplasm green for "done" (`#7ee787`), muted lavender text.
- Pure-CSS atmosphere: radial-gradient background glow, a CSS moon with
  box-shadow craters, two drifting fog layers.
- Serif display type (Georgia stack) for a storybook-haunted feel; system fonts
  only so the page renders identically offline.

## Error handling
- Corrupt or missing localStorage data → fall back to seed habits; the app never
  shows a blank page.
- localStorage write failure (private mode, quota) → app keeps working in memory
  for the session.
- Empty habit list → friendly empty state with a ghost, not a blank screen.
