---
name: fxdesktop-design
description: Generate well-branded, Material 3 interfaces and assets for FxDesktop — a desktop-first (mouse + keyboard) design system that is Thai-first and multi-script. Use for production code (Flutter mobile → FxDesktop desktop → Jaspr → Web) or throwaway prototypes/mocks/decks. Carries the full framework knowledge, design tokens, typography, components, a live harness, and a per-platform implementation guide.
user-invocable: true
---

# FxDesktop DS — skill

FxDesktop DS is a **Material 3 design system tuned for the desktop** (dense controls, ribbon toolbars, data grids; mouse + keyboard), and the web/HTML companion to the [FxDesktop](https://github.com/jedt3d/FxDesktop) Flutter library. It is **Thai-first and multi-script**. This skill is the operating manual: read it, then the linked knowledge, then build.

## When to use
- Building or prototyping any FxDesktop UI (desktop app shells, ribbons, forms, data grids, inspectors).
- Producing Material 3 UI that must also work in Thai/Vietnamese/Arabic/Tamil.
- Generating Flutter (mobile or desktop), Jaspr, or web/CSS code that follows the FxDesktop brand.
- Making mocks, slides, or throwaway HTML artifacts on-brand.

If invoked with no other guidance, ask what to build, ask a few questions, then act as an expert designer who outputs HTML artifacts **or** production code, per the need.

## How this skill is organized (read in this order)
1. **This file** — routing, golden rules, per-platform quickstart.
2. **Knowledge** (`research/`) — the complete, source-derived framework map:
   - `research/fxdesktop-knowledge-map.md` — every component, enum, data model, the `.ribbon` format, undo, localization, lookup providers, layout specs. **The catalog.**
   - `research/fxdesktop-source-analysis.md` — *why* the controls were redesigned; the FxListBox line-of-business deep-read.
   - `research/multiscript-typography.md` — Thai-first / complex-script typography (looped vs headless, +25% line-height, RTL). **Required reading for any localized UI.**
3. **Implementation guide** (`references/`):
   - `references/desktop-profile.md` — the 3-layer model (foundation / mobile-M3 / desktop) and why M3 works on desktop; the audit posture.
   - `references/component-behavior.md` — per-component functionality, behavior, and design expectations **for each target platform**.
   - `references/crosswalk.md` — token + API map across Flutter / Jaspr / Web.
   - `AGENTS.md` — the short agent-facing crosswalk (compatible summary of the above).
4. **Foundations & components** — `styles.css` (link this one file), `tokens/`, `components/<group>/*` (each with `.jsx` + `.d.ts` + `.prompt.md`).
5. **Harness** (the hard proof) — `ui_kits/component_harness/` is the **Kitchen Sink**: every component family with a **desktop↔touch density toggle**, light/dark, and a dynamic-color seed picker. Open it to see and verify the system live. Other kits: `explorer_shell`, `data_gallery`, `ribbon_designer`.
6. **readme.md** — the design guide (context, content + visual foundations, iconography). **`readme.th.md`** is the Thai parallel.

## Bilingual documentation
English files are canonical; Thai parallels use a `.th.md` suffix (`readme.th.md`). When writing or updating Thai docs — or Thai UI copy — follow **`references/thai-voice.md`**: keep code identifiers, tokens, hex, sizes, and proper nouns in English; translate prose into natural, professional Thai; render long-form Thai in the **reading** face (Noto Sans Thai Looped) with `--fx-lh-reading`, UI Thai in the **headless** face. Mirror the English section order so the two read side by side.

## Platform priority & routing
Order of importance: **Flutter Mobile → Flutter FxDesktop → Jaspr → Web/CSS-JS.** When guidance conflicts, the higher-priority platform's idiom wins.

Routing rule:
- **Mobile target →** standard Material 3 (touch metrics, `[data-density="comfortable"]` on web; `VisualDensity.standard`/`comfortable` in Flutter). Bottom nav, FAB, 48dp targets.
- **Desktop target (FxDesktop) →** the **desktop profile** (`[data-density="compact"]`; `VisualDensity.compact` + `FxTheme`): 28/34/42 controls, 2–4px radii, ribbon, multi-pane, 24px pointer hit-floor. **Ribbon, ListBox, and Grid are desktop-only — never render on mobile.**
- Same **foundation** (color roles + dynamic color, type scale, elevation, state layers, motion) underlies both — see `references/desktop-profile.md`.

## Golden rules (all platforms)
1. **Token-first.** Never hardcode a hex/size/radius a token already defines. `--md-sys-color-*` roles + `--fx-*` semantic aliases (grid/ribbon/state/density). Light + dark via `[data-theme="dark"]`.
2. **Respect density.** Desktop = 28/34/42, radii 2/4, body 13–14px. Don't apply mobile 48dp targets or fully-rounded pills on desktop; don't apply desktop density to mobile.
3. **Don't invent components.** The inventory is the 30 in `fxComponentRegistry` (mirrored here). A component with no source counterpart is an invention users won't recognize. Web-only helpers (`FxIcon`, `FxFlexItem`, `FxGridItem`) are documented as such.
4. **Typography is Thai-first & multi-script.** Headless **Noto Sans Thai** + Noto Sans for UI/headers/display; looped **Noto Sans Thai Looped** for reading/paragraphs with **+~25% line-height**; **Roboto Mono** for data/numbers/code (never complex-script body). Never tune line-height for Latin alone. RTL (Arabic) needs layout mirroring. See `research/multiscript-typography.md`.
5. **Keyboard + mouse are first-class on desktop:** focus rings (`--fx-focus-ring`), hover/press state layers, tooltips, keytips, tab traversal, right-click, resize cursors.
6. **Copy voice:** terse, sentence case ("New folder", "Copy path"), no emoji, numbers in mono. Every command needs **EN/TH/JA/NE** localization (ARB) + serializable model text (`FxLocalizedText`).
7. **Undo is app-level & semantic** (`FxUndoScope`/`FxUndoController`): table edits/paste/auto-fit commit *labeled* actions. Consumers wrap the app in an `FxUndoScope`.

## Per-platform quickstart
- **Flutter (mobile or FxDesktop):** `ThemeData(useMaterial3: true, colorScheme: ColorScheme.fromSeed(seedColor: Color(0xFF2563EB)))`; register the `FxTheme`/`FxRibbonThemeData` extensions with the density values (desktop) or `VisualDensity.comfortable` (mobile); bundle Noto via `google_fonts` with per-script `fontFamilyFallback`; reuse the `fx_desktop` package widgets — this skill says how they should *look and behave*. See `references/crosswalk.md`.
- **Jaspr:** inject `styles.css` as a stylesheet **and** consume the Dart `ColorScheme` map — Jaspr is the web/Dart bridge, so it can use both the CSS tokens and the Flutter role values. See `references/crosswalk.md` (Jaspr section).
- **Web/CSS-JS:** link `styles.css`; use `var(--md-sys-color-*)` / `var(--fx-*)`; mount the React components from `_ds_bundle.js` under `window.<Namespace>` (run the design-system compiler for the exact namespace), or read `components/<group>/*.jsx` as reference.

## Producing artifacts
For slides/mocks/prototypes: copy assets out, build static HTML, link `styles.css`, load Material Symbols from CDN for icons. For production: read the rules here + `references/` and design as a brand expert. Source of truth for exact behavior/metrics is the FxDesktop repo and `research/`.
