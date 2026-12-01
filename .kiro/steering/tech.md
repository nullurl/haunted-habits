# Tech Steering — Haunted Habits

## Stack
- Plain HTML + CSS + JavaScript. No frameworks, no bundler, no build step,
  no dependencies, no CDN assets.
- Runs on any static host (GitHub Pages) and fully offline once loaded.

## Conventions
- **Dates are local-time `YYYY-MM-DD` strings.** Never store or compare UTC
  date strings for user-facing days — timezone shifts would corrupt streaks.
- **State is a single object** (`{ habits: [...] }`) serialized to one
  localStorage key (`haunted-habits-v1`). One write path (`save()`), one read
  path (`load()`).
- **Completions are a sparse map** (`{ date: true }`); absence means not done.
- **Rendering is a full re-render** from state after every mutation. No partial
  DOM patching, no two sources of truth.
- **All user-facing strings live in the markup or in `app.js`** — no string
  building from untrusted input; habit names are inserted via `textContent`.
- **Icons are inline SVG** defined once in `app.js` (`ICONS`), reused by the
  picker and the habit cards.

## Verification (run before every release)
1. `node --check app.js` — syntax must pass.
2. Serve locally, curl `index.html`, `styles.css`, `app.js` — all HTTP 200.
3. Re-run the streak/week logic tests (see `tasks.md` step 9).
4. Reload the page in a browser and confirm seeded habits persist.
