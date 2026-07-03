# skills/ — two coexisting skills

This repo ships **one plugin with two skills** (see `.claude-plugin/marketplace.json`):

- **`material-3/`** — the mobile/Compose-first Material 3 base. **Vendored from
  [`jedt3d/material-3-skill`](https://github.com/jedt3d/material-3-skill)** via git subtree.
  **Do not edit** — that keeps upstream pulls conflict-free.
- **`fxdesktop/`** — the FxDesktop **desktop profile** on the same M3 foundation (this design
  system). Builds on `material-3`; routes **mobile → base, desktop → fxdesktop**.

## Status of the restructure (Phase 6)
Pre-built here (net-new packaging): `.claude-plugin/marketplace.json`,
`skills/fxdesktop/.claude-plugin/plugin.json`, this file.

Remaining git steps — done in the repo by Claude Code (they can't run inside the live
design-system tool without breaking its compiler; see `PHASE6_RESTRUCTURE.md`):
1. `git subtree add --prefix skills/material-3 https://github.com/jedt3d/material-3-skill master --squash`
2. `git mv` the design-system artifacts (currently at repo root — `SKILL.md`, `AGENTS.md`,
   `readme.md`, `PLAN.md`, `references/`, `research/`, `styles.css`, `tokens/`, `components/`,
   `ui_kits/`, `templates/`, `guidelines/`, `fonts/`, `_ds_bundle.js`) into `skills/fxdesktop/`.
   Keep card asset paths relative (`../../_ds_bundle.js`).
3. Confirm `skills/fxdesktop/SKILL.md` opens correctly and its routing header points at
   `skills/material-3` as the base.

## Sync-clean rule
- Upstream: `git subtree pull --prefix skills/material-3 <remote> master --squash` (fast-forwards
  because `material-3/` is never edited here).
- Ours: regenerate in the working tree and re-drop into `skills/fxdesktop/`.
