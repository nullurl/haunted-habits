# Structure Steering — Haunted Habits

```
haunted-habits/
├── index.html            # markup + habit-card <template>
├── styles.css            # all visuals, hand-built, no external assets
├── app.js                # all logic (IIFE, state → storage → render)
├── README.md             # what it is, features, how to run
├── LICENSE               # MIT
├── .gitignore            # local clutter only — never ignores .kiro/
└── .kiro/
    ├── steering/
    │   ├── product.md    # product principles & scope guardrails
    │   ├── tech.md       # stack & conventions
    │   └── structure.md  # this file
    ├── specs/
    │   └── haunted-habits/
    │       ├── requirements.md
    │       ├── design.md
    │       └── tasks.md
    └── hooks/
        └── hooks.json    # agent hooks: verify before publish
```

## Rules
- App code lives at the repo root so GitHub Pages serves `index.html` directly.
- `.kiro/` is committed. It is the spec record of how the app was built; it must
  never be gitignored.
- Keep the file count small. A new file needs a reason: one responsibility that
  does not belong in an existing file.
- No `node_modules/`, no build output, no generated files in the repo.
