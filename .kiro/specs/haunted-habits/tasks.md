# Tasks — Haunted Habits

Implementation checklist, in build order. Each task maps to the requirements
and design docs in this spec.

- [x] 1. Scaffold `index.html` — header (moon, title, date), stats row, week bar,
      add-habit form, habit list, footer. Habit card as a `<template>`.
- [x] 2. Write `styles.css` — dark Halloween palette, CSS fog + moon, responsive
      layout (stats collapse to 2 columns under 560px).
- [x] 3. Write `app.js` core — state load/save (localStorage `haunted-habits-v1`),
      seed habits on first run, local-time date helpers.
- [x] 4. Implement add habit — name input + 8-icon picker, validation, immediate render.
- [x] 5. Implement daily check-off — "Done today" toggle + per-day week-grid cells,
      future days locked.
- [x] 6. Implement streaks — current streak (today-or-yesterday rule) and best
      streak (366-day scan); total check-ins per habit.
- [x] 7. Implement weekly view — Mon–Sun grid per habit, week completion bar and
      percentage, header stats.
- [x] 8. Implement delete / reset / restore-sample-habits with confirm dialogs.
- [x] 9. Verify — `node --check app.js`; serve locally and curl all three files
      (200); static ID cross-check between HTML and JS; Node logic tests for
      streak/best-streak/week math (7/7 pass); headless DOM-shim render test
      (renders, seeds 3 habits, persists, stats 2/3 done today).
- [x] 10. Write `README.md`, MIT `LICENSE`, and this `.kiro/` spec record.
- [x] 11. Publish — public GitHub repo `nullurl/haunted-habits`, GitHub Pages
      enabled from `main`, Pages URL verified with curl (200).
- [ ] 12. Demo video (under 3 min, recorded by the owner — see shot list in the
      submission notes) and Devpost submission.
