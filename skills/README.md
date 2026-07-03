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

Git steps — DONE in the repo by Claude Code (they can't run inside the live
design-system tool without breaking its compiler; see `PHASE6_RESTRUCTURE.md`):
1. ✅ `git subtree add --prefix skills/material-3 https://github.com/jedt3d/material-3-skill master --squash`.
   Note: the upstream is a full plugin repo, so its skill lands nested at
   `skills/material-3/skills/material-3/` — kept intact (unedited) for clean `subtree pull`.
2. ✅ `git mv` the design-system artifacts (`SKILL.md`, `AGENTS.md`, `readme.md`, `PLAN.md`,
   `references/`, `research/`, `styles.css`, `tokens/`, `components/`, `ui_kits/`, `templates/`,
   `guidelines/`, `fonts/`, `_ds_bundle.js`) into `skills/fxdesktop/`. Card asset paths stayed
   relative (`../../_ds_bundle.js`, `base='../..'`) and resolve unchanged after the move.
3. ✅ `skills/fxdesktop/SKILL.md` routing header now states it builds on `skills/material-3`
   and routes mobile → base, desktop → fxdesktop profile.
4. ✅ Root `.claude-plugin/marketplace.json` lists both plugins (material-3 + fxdesktop).

## Sync-clean rule
- Upstream: `git subtree pull --prefix skills/material-3 <remote> master --squash` (fast-forwards
  because `material-3/` is never edited here).
- Ours: regenerate in the working tree and re-drop into `skills/fxdesktop/`.
