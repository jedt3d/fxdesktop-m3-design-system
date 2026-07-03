# FxDesktop DS × Material 3 — Integration Plan

_Living plan. Nothing here is built yet — review and adjust before we start._

## The goal (your five wishes)

1. **One skill set covering both mobile and desktop.**
2. **The skill already knows your FxDesktop components.**
3. **A design system compatible with Google Material 3 — passes the M3 audit as much as is acceptable.**
4. **Any agent (Codex, Claude Code, …) can read and understand points 1–3.**
5. **Hard proof = a Kitchen Sink app** containing every component state — the web equivalents of `fx-desktop-example`, `example-listbox-demo`, and `ribbon-toolbar-designer` — that works, is user-approved, and passes the audit.

---

## The architecture: three layers, nothing overridden

This is your refined model, and it is the spine of the whole system.

**Layer 1 — Foundation (shared by every platform).**
Color roles + tonal system + **dynamic color**, type-scale *relationships*, elevation model, state layers (hover/press/focus), shape *scale*, motion easing. Platform-agnostic. Pure M3. Reused verbatim.

**Layer 2 — Mobile metrics (M3 touch defaults, kept intact — NOT overridden).**
48dp targets, 40–56dp control heights, comfortable density, large/full radii, bottom nav / rail / drawer. This is strict Material 3. It stays pristine so the mobile audit passes untouched.
> ⚠️ We do **not** have this token set yet — our current `density.css` is desktop-only. Building the mobile/touch metric layer is new work (see Phase 2).

**Layer 3 — Desktop metrics (NEW, additive, explicitly "mouse + keyboard").**
28/34/42px controls, compact density, 2–4px radii, ribbon, multi-pane + inspector, 24px pointer hit-floor (WCAG 2.5.8), focus rings, keytips, right-click, tab traversal. Clearly labelled a desktop profile — a sibling to Layer 2, never a replacement.

Both metric layers sit on the same Layer 1. An agent selects Layer 2 **or** Layer 3 by target platform. In Flutter this maps directly to `VisualDensity` (comfortable = mobile, compact = desktop) on one shared `ThemeData` + a small `FxTheme`/`FxRibbonThemeData` extension for the desktop-only tokens. The ribbon and data grid are **desktop patterns composed from M3 primitives**, exactly as bottom-nav is a mobile pattern — added at the pattern layer, not a foundation violation.

---

## What we already have (reuse)

- **Tokens:** `tokens/colors.css` (light + GitHub-style dark), `typography.css`, `spacing.css`, `shape.css`, `elevation.css`, `density.css` (desktop).
- **Components:** all ~30 `Fx*` families (forms, choice, datetime, navigation, containers, feedback, data ListBox/Grid, layout, ribbon, localization, FxIcon) — each with `.jsx` + `.d.ts` + `.prompt.md` + a card.
- **UI kits (the proof, already started):** `component_harness` (≈ fx-desktop-example), `data_gallery` (≈ example-listbox-demo), `ribbon_designer` (≈ ribbon-toolbar-designer), `explorer_shell`.
- **Docs:** `readme.md` (design guide), `AGENTS.md` (platform crosswalk + rules), `SKILL.md` (agent-invocable).
- **Templates:** `explorer-shell`, `ribbon-designer`, (+ others).

---

## What's new to build

### Phase 1 — Foundation + dynamic color
- Split tokens into **foundation** vs **metric** files so Layers 2 and 3 share Layer 1 cleanly.
- Add **dynamic color** (now in scope): tonal-palette generation (seed → tones 0–100 for primary/secondary/tertiary/neutral/error), documented, with the fixed `#2563EB` brand seed as the default. Reconciles with M3's Material You.
- **Typography = Noto, Thai-first** (replaces IBM Plex). Thai is the primary language, English secondary. The type system carries **three font intents**, chosen by role — not one family:
  - **Reading / long text →** `Noto Sans Thai Looped` (the looped "head" that guides Thai reading is a **must** for paragraphs) + `Noto Sans` for Latin. Reading roles (body-large/paragraph) get **+25% line-height** vs the Latin baseline, because Thai stacks vowels/tone marks above and below and needs the vertical room.
  - **GUI / small UI text →** `Noto Sans Thai` (loopless/modern — cleaner at small GUI sizes) + `Noto Sans`. Tighter line-height (dense).
  - **Numbers / accounting / financial / code →** monospace (`Roboto Mono` or `JetBrains Mono`). **Never for Thai body** — mono is Latin/numeric/code only.
  - Scripts also covered: `Noto Sans JP` (Japanese), `Noto Sans Devanagari` (Nepali), wired as `fontFamilyFallback` after the Latin face.
  - New tokens: `--fx-font-reading` (looped), `--fx-font-ui` (loopless), `--fx-font-mono`; and dual line-height scales `--fx-lh-reading` (+25%) vs `--fx-lh-ui`.
  - **Light theme is the default** everywhere.

### Phase 2 — Mobile metric layer (Layer 2)
- Author the touch/comfortable token set (48dp floor, 40–56 heights, large radii) as a distinct, switchable layer (`[data-density="comfortable"]`), so the same components can render mobile-correct.

### Phase 3 — Reference docs in the material-3-skill format
Author `references/` matching their six-doc structure, extended:
- `color-system.md` (roles + dynamic color + the brand seed)
- `typography-and-shape.md` (Noto scale + shape scale, per-layer radii)
- `component-catalog.md` (**mobile M3 catalog + the Fx desktop catalog**, with a "which to use when" rule)
- `layout-and-responsive.md` (window size classes + desktop multi-pane/inspector)
- `navigation-patterns.md` (bottom-nav/rail/drawer **+** ribbon / menu bar / command patterns)
- `theming-and-dynamic-color.md` (seed, tonal gen, light/GitHub-dark, VisualDensity)
- `desktop-profile.md` (**new** — the Layer 3 spec: why M3 works on desktop, pointer ergonomics, density tokens, mouse/keyboard affordances)

### Phase 4 — Profile-aware audit
Two rulesets so both platforms pass their own bar:
- **Mobile audit** = strict M3 (unchanged).
- **Desktop audit** = M3 foundation conformance **+** declared desktop deviations (heights 28/34/42, radii 2/4, hit-floor 24px). What must NEVER deviate either way: color-role usage (no hardcoded hex), type-scale relationships, contrast, keyboard focus.
- Deliver as a documented checklist (+ the tool's `_adherence` ruleset where applicable).

### Phase 5 — The Kitchen Sink (hard proof)
One unified app, density-toggled, that is the definitive proof:
- **Every component, every state**, all three desktop source demos represented (harness ≈ fx-desktop-example + listbox gallery ≈ example-listbox-demo + ribbon designer ≈ ribbon-toolbar-designer).
- **Density toggle (comfortable ↔ compact)** — the shared-foundation controls render mobile *and* desktop from the same code = live proof of Layers 2 & 3 on Layer 1.
- **Mobile-only M3 patterns** (bottom nav, FAB, nav rail, chip, snackbar, bottom sheet) built as a small NEW React set so *comfortable* mode is a legitimate **mobile Kitchen Sink** — not resized desktop. _(Main net-new build; phased after desktop is approved.)_
- **Desktop-only patterns** (ribbon, grid, inspector, multi-pane) show in compact mode only.
- **Light default** + GitHub-dark toggle + **dynamic-color seed picker** + **Thai/English text-sample switch** (to prove looped-body + 25% line-height).
- Runs cleanly, user-approved; compact passes the desktop audit, comfortable passes the mobile audit for shared controls.

### Phase 6 — Packaging into the skill (sync-clean)
- **Leave `skills/material-3/` untouched** so upstream updates from the original fork sync with zero conflicts.
- Add our work as an **additive sibling skill** `skills/fxdesktop/` (its own `SKILL.md` + `references/` + the live `fxdesktop-ds/`), plus an additive entry in `marketplace.json`. One plugin, two skills = still "one skill set," but cleanly separable.
- The sibling skill's `SKILL.md` declares it **builds on** material-3 and routes **mobile → M3 base, desktop → FxDesktop profile**; live DS artifacts labelled "web/preview only."

---

## Final shape (how it slots together)

```
material-3-skill (enhanced — additive, sync-clean)
├── skills/
│   ├── material-3/               # ORIGINAL — untouched, syncs upstream
│   │   ├── SKILL.md
│   │   └── references/ (their 6 docs)
│   └── fxdesktop/                # OURS — additive sibling skill
│       ├── SKILL.md              # builds on material-3; routes by platform
│       ├── references/
│       │   ├── desktop-profile.md        # Layer 3 spec (mouse+keyboard)
│       │   ├── typography-thai-first.md   # looped/loopless + 25% line-height
│       │   ├── component-catalog-fx.md    # the Fx desktop catalog
│       │   ├── theming-dynamic-color.md   # seed → tonal, VisualDensity
│       │   └── crosswalk.md               # Flutter / Jaspr / Web token map
│       └── fxdesktop-ds/         # this live system (web/preview + Kitchen Sink)
│           ├── AGENTS.md  readme.md  styles.css
│           ├── tokens/ (foundation + mobile + desktop)
│           └── components/  ui_kits/  templates/  fonts/(Noto)
└── marketplace.json              # + additive entry for skills/fxdesktop
```

Platform priority throughout: **Flutter Mobile → Flutter FxDesktop → Jaspr → Web/CSS-JS.**

---

## Honest limitations (respecting standardization)

- Desktop code will **not** pass a *strict mobile* M3 audit — by design. It passes the **desktop-profile** audit. Both are documented; neither weakens the other.
- Mobile stays reference-doc knowledge + a **new small live mobile-M3 set** (nav bar, FAB, rail, chip, snackbar, sheet) for the comfortable Kitchen Sink; the shared Fx controls demonstrate the foundation via the density toggle. (Ribbon/grid remain desktop-only patterns.)
- Dynamic color on desktop uses the same tonal engine but defaults to the fixed brand seed for product consistency.

---

## Resolved decisions

1. **Typography = Noto, Thai-first** (see Phase 1 detail). Latin pairs with **Noto Sans**; Thai is primary.
2. **Ships as a sync-clean additive sibling skill** `skills/fxdesktop/` in the fork — original `material-3` untouched (Phase 6).
3. **Production order = web/React first as the design source of truth & approvable proof**, then Flutter + Jaspr implement against it via the skill. (Priority-of-importance stays Flutter-first; order-of-production is web-first because it's the only medium we can render, verify, and approve here.)
4. **Light theme is the default.**
5. **Dynamic color is in scope.**
6. **Jaspr is a first-class target** — gets its own crosswalk section (can consume CSS tokens *and* the Dart `ColorScheme` map).

---

## Authoritative requirements (user, latest)

1. **The SKILL is the primary deliverable — it must contain ALL knowledge, well-structured, with a HARNESS + an IMPLEMENTATION GUIDE.** Not just token tables: the complete operating manual. It must (a) carry the full framework knowledge (from `research/*` — components, options, ribbon model, undo, localization, lookup), (b) provide a **harness** the agent can render + verify (the Kitchen Sink / component-state matrix), and (c) a **per-platform implementation guide**.
2. **Per-platform clarity is mandatory.** For every component/pattern the skill states **functionality, behavior, and design expectations clearly for each targeted platform** (Flutter Mobile · Flutter Desktop/FxDesktop · Jaspr · Web). What works where, what's **desktop-only** (ribbon, ListBox, Grid), what changes by density, what is **mocked vs real**.
3. **Multi-script typography is a foundation pillar** (see `research/multiscript-typography.md`). Complex scripts (Thai/Vietnamese/Arabic/Tamil) stack on multiple vertical levels and break Latin-tuned line-heights. Thai needs **+25% reading line-height** and the **looped('head') = reading / headless = GUI/header/display** split (the head is a reading-speed cue like a Latin serif). Arabic adds RTL mirroring. The typography reference must teach this.

**React scope note:** the web/React build renders **what it can**; anything Flutter-specific (semantic undo wiring, ICU Thai word-wrap, platform pickers, RTL bidi) is **mocked with a visible note** rather than fully implemented — the skill's implementation guide carries the real Flutter/Jaspr contract.

## Delivery / sync
- **This project is the working tree / source of truth.** Sync to `jedt3d/fxdesktop-m3-design-system` (default `main`) via **Claude Code handoff** (agent commits/pushes in a local clone — this tool cannot push).
- **Cadence:** push everything as-is now (initial drop), then revise and re-push updates until finished.
