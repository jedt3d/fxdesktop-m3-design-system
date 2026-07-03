**English** · [ภาษาไทย](readme.th.md)

# FxDesktop DS

A **Material 3 design system tuned for the desktop** — dense controls, mouse + keyboard affordances, ribbon toolbars, and data-grid surfaces. It is the web/HTML companion to the [**FxDesktop**](https://github.com/jedt3d/FxDesktop) Flutter component library, and it adapts Google's Material 3 from a mobile-first system into one that fits real desktop windows, inspectors, dense forms, and Xojo-style desktop tooling.

Consumers link one file: **`styles.css`** (an `@import` manifest). Components mount from the compiled bundle under the namespace reported by `check_design_system`.

---

## Product context

FxDesktop is a **desktop-first Flutter component and layout library** for building Xojo-style UI design tools, previews, and generators. From its own README: *"FxDesktop is not a mobile design-system wrapper. Flutter already has strong mobile and tablet layout primitives. Responsive features are added here only when they help desktop windows, Flutter Web/WASM, split panes, inspectors, or multi-size desktop workflows."*

It provides CSS-like layout widgets (`FxFlexLayout`, `FxGridLayout`), Xojo-comparable desktop controls (`FxButton`, `FxTextField`, `FxGroupBox`, …), deep data controls (`FxListBox`, `FxGrid`), a widget-native `FxRibbonToolbar` + embeddable `FxRibbonDesigner`, app-level semantic undo, and four-locale (EN/TH/JA/NE) localization. It is built on Flutter Material 3 (`useMaterial3: true`) but deliberately denser and tighter than mobile Material.

This DS re-expresses those foundations and components as web tokens + React primitives so designers can prototype FxDesktop interfaces in HTML.

### Sources used (store for reference — reader may not have access)
- **Flutter library codebase:** `FxDesktop/` (mounted) — token source of truth is `lib/src/fx_theme.dart` and `lib/src/fx_ribbon_theme.dart`; component inventory from `lib/src/fx_components.dart` (`fxComponentRegistry`); Explorer ribbon from `FxRibbonSamples.explorer()`; seed color + example theme from `fx-desktop-example/lib/main.dart`.
- **GitHub:** <https://github.com/jedt3d/FxDesktop> — explore for exact widget behavior, Xojo mapping, ListBox/Grid depth, and ribbon schema.
- **Material 3 skill (analyzed):** <https://github.com/jedt3d/material-3-skill> — the mobile/Compose-first MD3 skill this system adapts for desktop.
- **Fonts:** Noto family (Thai-first), Google Fonts CDN — **Noto Sans Thai Looped** (reading/“head”), **Noto Sans Thai** (UI/headless), **Noto Sans** (Latin), **Roboto Mono** (data). See `research/multiscript-typography.md`. (Originally prototyped with the user's IBM Plex uploads.)

> **Explore the repositories above** to build higher-fidelity FxDesktop designs — the Flutter source carries exact metrics, keyboard/mouse semantics, and Xojo mappings beyond what this DS captures.

---

## Material 3 → desktop: the gap analysis

The `material-3-skill` is **Compose/mobile-first**: 48dp touch targets, fully-rounded corners, tonal-only elevation, bottom navigation, phone→foldable window classes. FxDesktop needs a different posture. This DS encodes the desktop overrides:

| Concern | Mobile M3 | FxDesktop DS (desktop) |
|---|---|---|
| Control height | 40–56dp | **28 / 34 / 42px** (`FxControlSize` compact/regular/large) |
| Corner radius | 8–full | **2px ribbon · 4px controls** (rectangular, dense) |
| Body text | 16px | **13–14px** (more content per viewport) |
| Primary input | touch | **mouse + keyboard**: hover/press state layers, focus rings, right-click affordances, keytips, tab traversal |
| Data display | lists | **dense tables** — `FxListBox` (record selection, sort, multi-select) + `FxGrid` (inline cell edit), gridlines, alternating rows, header row |
| Command surface | app bars / bottom nav | **ribbon toolbar** (tabs → groups → large/medium/small commands, split/dropdown, column breaks) |
| Layout | single-pane, foldable | **multi-pane**: table + inspector, split panes, group boxes |
| Elevation | tonal only | tonal **+ tight low-spread shadows** for overlays against busy backgrounds |
| Motion | spring / expressive | **fast utility motion** (120–200ms), no bouncy springs on dense controls |

What the mobile skill still lacks for desktop and this DS adds: a **density system**, **keyboard-first focus + shortcut** tokens, **table/grid tokens** (`--fx-grid-*`), a **ribbon token set** (`--fx-ribbon-*`), and dense **multi-pane** layout guidance.

---

## Content fundamentals

FxDesktop copy is **terse, professional, and tool-like** — it reads like a desktop business application, not marketing.

- **Voice:** neutral and instructional. Field labels are short nouns ("Customer", "Order No", "Status", "Due date"). Helper text is a short declarative sentence ("Required single-line input.", "Groups on commit/blur.").
- **Casing:** **Sentence case** for labels, buttons, and menu items ("New folder", "Copy path", "Select all", "Save changes") — not Title Case. Column headers in tables render in `UPPERCASE` via styling, not in the source string.
- **Person:** avoid "I"/"you". Address the object, not the user ("Paste from clipboard", "Move to").
- **No emoji.** Iconography carries visual meaning; emoji are never used in product copy.
- **Numbers & data** use the mono face: order numbers, totals, hex, timestamps.
- **Localization is first-class.** Every command has EN/TH/JA/NE variants; Thai text (e.g. "หน้าหลัก", "คัดลอก") must render correctly — hence **Noto Sans Thai** (headless) for UI and **Noto Sans Thai Looped** for reading. Repeated English words still get context-specific keys.
- **Vibe:** precise, dense, dependable. A power-user tool that respects the operator's time and screen space.

Examples from the source: buttons `Primary`, `Cancel`, `Save order`; ribbon commands `Pin to Quick access`, `Copy path`, `Paste shortcut`, `Invert selection`; helper `Comparable to DesktopTextField/WebTextField.`

---

## Visual foundations

- **Color** — a Material 3 scheme generated around the FxDesktop seed **`#2563eb`** (brand blue = `primary`). Slate neutrals for `secondary`, teal `tertiary`, plus explicit `success #16a34a` / `warning #b45309` / `error #dc2626` for validation and cell state. Full light + dark schemes (`[data-theme="dark"]`). Surfaces are near-neutral tonal tiers, not colored. Imagery: none shipped — the system is chrome, not photography.
- **Type** — Thai-first, two intents by role: **Noto Sans Thai** (headless) + **Noto Sans** for UI/headers/display; **Noto Sans Thai Looped** (the Thai “head” aids reading like a Latin serif) for paragraphs/long text with **+~25% line-height**; **Roboto Mono** for data/numbers/hex/JSON/shortcuts (never complex-script body). Complex scripts (Thai/Vietnamese/Arabic/Tamil) stack marks vertically, so line-height is script-aware, never Latin-tuned. See `research/multiscript-typography.md`. M3 type scale, retuned tighter/smaller for density (body 13–14px).
- **Spacing** — 8dp base with a **4px desktop sub-grid** that does most of the work (dense cells, ribbon padding). `FxTheme` control padding is 10px horizontal.
- **Shape** — tight: **2px** ribbon controls, **4px** framed controls, 6px menus, 8px cards, `full` reserved for chips/badges/swatches only. Primary buttons are rectangular, not pill-shaped.
- **Backgrounds** — flat tonal surfaces. App background `#f6f7f9`; control backgrounds white (`surface-container-lowest`). **No gradients, no textures, no illustration, no full-bleed imagery.**
- **Borders** — 1px is the workhorse. `outline` for control borders/text-field frames; `outline-variant` for dividers and gridlines (`#d1d5db`).
- **Shadows** — tonal elevation first; **tight, low-spread shadows** (elevation 1–5) only for overlays (menus, dropdowns, dialogs, dragged rows). Never soft mobile "card float".
- **Cards** — 8px radius, 1px `outline-variant` border, `surface` background, minimal or no shadow at rest. Group boxes use a titled `fieldset` frame.
- **Corner radii recap** — 2 / 4 / 6 / 8 / 12 / full.
- **Animation** — fast utility motion, 120ms hover/press, 160–200ms overlays; M3 standard/emphasized easing curves. No infinite/decorative loops (only `FxProgressWheel` spins). Respect `prefers-reduced-motion`.
- **Hover** — subtle primary state layer (`--fx-state-hover`, 8% primary). **Press** — deeper 14% layer + a 0.5px nudge on buttons; no scale/bounce. **Focus** — a 2px primary focus ring (keyboard-first).
- **Selection** — rows/cells use `--fx-grid-selection-bg #dbeafe` (blue) with `#0f2d6b` text; dark theme flips to `#274b8f`.
- **Transparency / blur** — used sparingly; state layers use `color-mix` alpha. No glassmorphism.
- **Layout rules** — fixed top ribbon + status bar; scrolling lives in the content pane and inside tables, not the window. Dense multi-pane (table + inspector) is the canonical shape.

---

## Iconography

- **System:** [**Material Symbols (Outlined)**](https://fonts.google.com/icons) loaded from Google Fonts CDN — the closest web match to Flutter's Material Icons used throughout FxDesktop. ⚠️ *Substitution flag:* the Flutter package uses the native `Icons.*` set + an `iconKey` registry (Material/SVG/PNG) for the ribbon; on the web we substitute Material Symbols Outlined at matching weights. If you need exact ribbon SVG/PNG assets, pull them from the FxDesktop repo.
- **Wrapper:** `FxIcon` (an intentional DS addition — see below) renders any Material Symbols glyph with `size`/`color`/`filled`/`weight`. `FxRibbonIconView` maps a ribbon `iconKey` (e.g. `copy`, `move_to`, `new_folder`) to a glyph via a registry, mirroring the Flutter icon renderer.
- **Usage:** icons are 16px in dense controls/ribbon-small, 18px default in controls, 32px for ribbon large commands. Outlined (unfilled) is the default; filled is used for status affirmations (success/warning). Column-header "✓" and boolean cells render check glyphs.
- **No emoji, no hand-drawn SVG.** No logo/brand illustration exists in the source.
- **Load once per page:** `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200">`

---

## Brand / logo

The FxDesktop source ships **no logo mark**. Where a mark would go, set the name in Noto Sans Thai Bold with the **`Fx`** prefix in brand blue (`#2563eb`). Do **not** invent a logotype. See the "Wordmark" brand card.

---

## Intentional additions

Everything else maps 1:1 to the `fxComponentRegistry`. Two additions, both flagged:
- **`FxIcon`** — a Material Symbols wrapper. The Flutter package uses `Icons.*` directly; the web needs a glyph wrapper. Used by every component that shows an icon.
- **`FxFlexItem` / `FxGridItem`** — child helpers exported alongside `FxFlexLayout` / `FxGridLayout` (they mirror `FxFlexItem` in the Flutter API).

---

## Index / manifest

**Root**
- `styles.css` — global entry (`@import` manifest; link this)
- `tokens/` — `fonts.css` (Noto CDN), `palettes.css` (tonal ramps), `colors.css`, `typography.css`, `spacing.css`, `shape.css`, `elevation.css`, `density.css` (compact/comfortable metric layers)
- `fonts/` — original IBM Plex TTFs (superseded by Noto CDN; kept for optional offline bundling)
- `guidelines/` — 16+ foundation specimen cards (Colors / Type / Spacing / Shape / Brand) + `foundations.md`/`.th.md`
- `guides/` — human-facing bilingual guides: `quickstart`, `principles`, `do-and-dont`, `composition-patterns`, `accessibility`
- `LICENSE` (MIT) · `CHANGELOG.md` · `CONTRIBUTING.md` (bilingual)
- `components/` — React primitives (see below)
- `ui_kits/` — full-screen product recreations
- `SKILL.md` — Agent-Skills-compatible entry
- `references/` — implementation guide: `desktop-profile.md`, `component-behavior.md` (per-platform), `crosswalk.md` (Flutter/Jaspr/Web), `thai-voice.md` (Thai translation & terminology guide)
- `research/` — source-derived framework knowledge: `fxdesktop-knowledge-map.md`, `fxdesktop-source-analysis.md`, `multiscript-typography.md`
- `AGENTS.md` — how coding agents (Codex / Claude Code) apply this system per platform (Flutter → Jaspr → Web), with a full token crosswalk
- `readme.md` — this file

> **Bilingual docs:** English is canonical; **`readme.th.md`** is the Thai parallel. New Thai docs follow `references/thai-voice.md` (voice + terminology; code identifiers, tokens, hex, and proper nouns stay in English).

**Components** (`components/<group>/`, each with `.jsx` + `.d.ts` + `.prompt.md` + a group card)
- `core/` — FxIcon
- `forms/` — FxButton, FxTextField, FxTextArea, FxCheckBox, FxLabel, FxStyledLabel
- `choice/` — FxRadioButton, FxRadioGroup, FxPopupMenu, FxComboBox, FxLookupComboBox, FxSlider, FxColorPicker
- `datetime/` — FxDateTimePicker
- `navigation/` — FxSegmentedButton, FxTabPanel, FxPagePanel, FxCardContainer, FxDisclosureTriangle
- `mobile/` — FxFab, FxBottomNav, FxChip (Material 3 touch patterns; desktop uses ribbon/rail instead)
- `containers/` — FxGroupBox, FxSeparator
- `feedback/` — FxProgressBar, FxProgressWheel
- `data/` — FxListBox, FxGrid
- `layout/` — FxFlexLayout (+FxFlexItem), FxGridLayout (+FxGridItem)
- `l10n/` — FxLocalizationGallery
- `ribbon/` — FxRibbonToolbar, FxRibbonDesigner, FxRibbonIconView (+ `samples.js` Explorer definition)

**Templates** (`templates/<slug>/` — consumer starting points, authored as Design Components)
- `explorer-shell/` — Explorer ribbon app shell with light/dark toggle
- `data-gallery/` — ListBox + Grid + lookup
- `ribbon-designer/` — the ribbon designer surface
- `mobile-order/` — responsive touch order screen (comfortable density)

**UI kits** (`ui_kits/<product>/index.html` + `README.md`)
- `explorer_shell/` — Explorer ribbon app shell (ribbon + orders table + inspector) — *Starting Point*
- `data_gallery/` — ListBox & Grid gallery (sort, select, inline edit, lookup)
- `ribbon_designer/` — Ribbon Designer (tree + preview + inspector + JSON)
- `mobile_demo/ (responsive touch demo) · component_harness/` — every component family, one per row with state variants (mirrors fx-desktop-example)

---

## Coverage note

All families from `fxComponentRegistry` are built as standalone primitives, including `FxLookupComboBox` (hosted multi-column lookup) and `FxLocalizationGallery` (EN/TH/JA/NE locale proof matrix). Dark theme ships across all tokens — set `data-theme="dark"` on the page `<html>` (the Explorer template has a built-in toggle).
