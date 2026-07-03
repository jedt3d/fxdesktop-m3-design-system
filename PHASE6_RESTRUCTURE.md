# Phase 6 — repo restructure (sync-clean additive sibling skill)

Executable plan for **Claude Code** in the local clone of
`jedt3d/fxdesktop-m3-design-system`. Goal: package this system as an **additive
sibling skill** next to the original `material-3-skill`, so upstream updates from the
fork sync with **zero conflicts** — you never edit the original.

## Why
`material-3-skill` is mobile/Compose-first M3 (SKILL.md + 6 reference docs). FxDesktop DS
is a **desktop profile + live system on the same M3 foundation**. Keep them side by side:
mobile audits stay strict-M3; desktop is an opt-in profile. See `PLAN.md` and
`references/desktop-profile.md`.

## Target layout
```
fxdesktop-m3-design-system/
├── skills/
│   ├── material-3/                 # VENDORED FROM jedt3d/material-3-skill — DO NOT EDIT
│   │   ├── SKILL.md                #   (git subtree/submodule or copied; syncs upstream)
│   │   └── references/ (their 6 docs)
│   └── fxdesktop/                  # OURS — everything currently at repo root moves here
│       ├── SKILL.md                #   (current root SKILL.md)
│       ├── AGENTS.md  readme.md  PLAN.md
│       ├── references/ (desktop-profile, component-behavior, crosswalk)
│       ├── research/ (knowledge-map, source-analysis, multiscript-typography)
│       ├── styles.css  tokens/  components/  ui_kits/  templates/  guidelines/  fonts/
│       └── _ds_bundle.js (generated)
└── marketplace.json                # additive entry listing BOTH skills
```

## Steps
1. **Vendor the base, read-only:** add `jedt3d/material-3-skill` as a git subtree at
   `skills/material-3/` (or submodule). Never modify it — that's what keeps upstream sync
   trivial (`git subtree pull`).
2. **Move ours:** `git mv` every current root artifact (SKILL.md, AGENTS.md, readme.md,
   PLAN.md, references/, research/, styles.css, tokens/, components/, ui_kits/, templates/,
   guidelines/, fonts/) into `skills/fxdesktop/`. Fix relative paths if any break (the DS is
   self-referential via `styles.css`; cards use `../../_ds_bundle.js` — keep those relative).
3. **Routing header:** at the top of `skills/fxdesktop/SKILL.md` state it **builds on**
   `skills/material-3` and routes **mobile → material-3 base, desktop → fxdesktop profile**
   (already written — confirm the wording).
4. **marketplace.json:** add an additive entry for `skills/fxdesktop` alongside the existing
   `material-3` entry. One plugin, two skills. Do not remove or rewrite the material-3 entry.
5. **Verify:** the `_ds_bundle.js`/cards still resolve (open a card locally); `git status`
   shows only additions + moves, no edits inside `skills/material-3/`.

## Sync-clean rule
- **Upstream update:** `git subtree pull --prefix skills/material-3 <material-3-remote> master`.
  Because we never touched those files, it fast-forwards cleanly. Then, if the base changed
  something our profile overrides, adjust only `skills/fxdesktop/references/*`.
- **Our updates:** regenerate the DS here, re-drop into `skills/fxdesktop/` (this project stays
  the working tree / source of truth — see `HANDOFF_TO_CLAUDE_CODE.md`).

## Not required
Do NOT try to merge our components into their reference docs, or convert our live DS into
prose. The two skills coexist; the router in our SKILL.md picks the right one by platform.
