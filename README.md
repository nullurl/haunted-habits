# Haunted Habits

A spooky habit tracker with a polished Halloween UI. Add habits, check them off
daily, grow streaks, and watch your week come alive — all in one static page.

**Live demo:** https://nullurl.github.io/haunted-habits/

Built for [Kiroween 2026](https://kiroween.devpost.com/) (Costume Contest).

## Features

- **Add custom habits** — name + one of 8 original spooky icons (ghost, pumpkin,
  moon, bat, candle, spider, skull, potion).
- **Check off habits per day** — one tap marks today done; any day in the current
  week (Mon–Sun) can be toggled from the week grid. Future days are locked.
- **Streaks** — current streak and best streak per habit, plus total check-ins.
  A missed day honestly breaks the chain.
- **Weekly progress view** — a Mon–Sun grid per habit, an overall week completion
  bar and percentage, and header stats (done today, best streak, total check-ins).
- **Persistence** — everything lives in `localStorage`; reload and your habits
  and streaks are still there. First visit seeds 3 sample habits you can delete
  or reset.
- **Spooky dark UI** — hand-built CSS: glowing moon, drifting fog, pumpkin-orange
  accents. No copyrighted images, music, or trademarks; all icons are original
  inline SVGs.

## Run locally

No build step, no dependencies, no server code. Any static server works:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Or just open `index.html` directly in a browser.

## Tech notes

- Plain HTML + CSS + JavaScript, zero dependencies, zero CDN assets — the app
  runs fully offline once loaded.
- Dates are local-time `YYYY-MM-DD` strings so streaks never shift across
  timezones. Completions are stored as a sparse map (`{ date: true }`) under the
  localStorage key `haunted-habits-v1`.
- Current streak counts consecutive done days ending today, or yesterday if
  today isn't done yet; best streak scans up to 366 days back.
- Rendering is a full re-render from state after every mutation — one source
  of truth, no partial DOM patching.

## How it was built

The project follows a Kiro-style spec-driven workflow, recorded in
[`.kiro/`](.kiro/):

- `.kiro/specs/haunted-habits/requirements.md` — user stories + acceptance criteria
- `.kiro/specs/haunted-habits/design.md` — architecture, state model, key decisions
- `.kiro/specs/haunted-habits/tasks.md` — implementation checklist
- `.kiro/steering/` — product, tech, and structure guidance
- `.kiro/hooks/hooks.json` — verification hooks that run before publish

Note: the Kiro CLI binary was not available in the build environment, so the
`.kiro/` files were hand-authored as the honest spec record of the workflow
that was followed — no Kiro binary was used.

## License

MIT — see [LICENSE](LICENSE).
