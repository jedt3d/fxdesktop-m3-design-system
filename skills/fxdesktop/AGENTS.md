# AGENTS.md — using FxDesktop DS from Codex / Claude Code / other agents

This file tells a **coding agent** how to apply the **FxDesktop DS** design system when building the FxDesktop product (and its siblings) on real platforms. Read this first, then `readme.md` for the full design guide, then the token files under `tokens/`.

> **Where this lives:** this is the **FxDesktop DS** folder, intended to sit at
> **`design-system/` inside the [`jedt3d/FxDesktop`](https://github.com/jedt3d/FxDesktop) repo**.
> "This repo / this folder" below always means *this design-system folder*, not the
> Flutter package around it. The functional widget code is the surrounding
> `fx_desktop` package (`lib/src/`); this folder is its visual + interaction guideline.

---

## Platform priority

Apply this system in this order of importance. When guidance conflicts, the higher-priority platform's idioms win.

1. **Flutter — Mobile** (standard Material 3, touch densities)
2. **Flutter — FxDesktop** (desktop-dense Material 3: the primary desktop target)
3. **Jaspr** (Dart web framework)
4. **Web / CSS / JS** (this repo's React + `styles.css` is the canonical web form)

---

## Golden rules (all platforms)

1. **Token-first.** Never hardcode a hex/size/radius that a token already defines. The single source of truth is `tokens/` (web) and the crosswalk tables below (Flutter/Jaspr).
2. **Respect density.** FxDesktop is *desktop* Material 3 — control heights **28 / 34 / 42px**, radii **2px (ribbon) / 4px (controls)**, body text **13–14px**. Do **not** apply mobile 48dp targets or fully-rounded pill buttons on desktop. On Flutter *Mobile*, use standard Material 3 touch metrics with the same color + type.
3. **Don't invent components.** The inventory is fixed by `fxComponentRegistry` in the Flutter package (mirrored in this DS). Build only those families. A component with no counterpart in the source is an invention users won't recognize. The only intentional web-only additions are `FxIcon`, `FxFlexItem`, `FxGridItem` (documented in `readme.md`).
4. **Copy voice.** Terse, sentence case ("New folder", "Copy path"), no emoji, numbers/data in the mono face. Every command needs EN/TH/JA/NE localization (see `components/l10n/`).
5. **Keyboard + mouse are first-class** on desktop: focus rings (`--fx-focus-ring`, 2px primary), hover/press state layers, tooltips, keytips, tab traversal, right-click affordances.

---

## Color crosswalk

Seed: **`#2563EB`**. Web roles live in `tokens/colors.css` as `--md-sys-color-*`; the same roles map 1:1 to Flutter `ColorScheme`.

### Flutter (Mobile + FxDesktop)
```dart
final scheme = ColorScheme.fromSeed(
  seedColor: const Color(0xFF2563EB),
  // brightness: Brightness.dark, // for dark mode
);
final theme = ThemeData(useMaterial3: true, colorScheme: scheme);
```
Key role values (light) — use these if you pin exact brand values instead of `fromSeed`:

| Role | Light | Dark (GitHub-style, low-contrast) |
|---|---|---|
| primary | `#2563EB` | `#388BFD` |
| onPrimary | `#FFFFFF` | `#FFFFFF` |
| primaryContainer | `#DBEAFE` | `#1F2F4D` |
| surface | `#FBFCFD` | `#0D1117` |
| onSurface | `#1A1C1E` | `#C9D1D9` |
| onSurfaceVariant | `#43474E` | `#8B949E` |
| surfaceContainer | `#EEF0F2` | `#161B22` |
| outline | `#9AA2AD` | `#484F58` |
| outlineVariant (dividers) | `#D1D5DB` | `#30363D` |
| error | `#DC2626` | `#F85149` |

Semantic extras (not in `ColorScheme`): success `#16A34A` / `#3FB950`, warning `#B45309` / `#D29922`.

Table/grid tokens map to `FxTheme` fields: `gridLineColor #D1D5DB`, `headerBackground #F3F4F6`, `alternatingRowBackground #F9FAFB`, `selectionBackground #DBEAFE`.

> **Dark theme is GitHub-style** (deliberately low-contrast) — not the default M3 dark. Use the dark column above verbatim rather than `fromSeed(brightness: dark)` if you want the intended feel.

### Jaspr / Web
Link `styles.css` (Jaspr: inject as a stylesheet; Web: `<link>`), then read `var(--md-sys-color-*)` / `var(--fx-*)`. Dark mode: set `data-theme="dark"` on the root element.

---

## Typography crosswalk

Faces (Noto, Thai-first — Google Fonts CDN): **Noto Sans Thai** (UI/headless) + **Noto Sans** (Latin) for UI/headers/display; **Noto Sans Thai Looped** (reading/“head”) for paragraphs with **+~25% line-height**; **Roboto Mono** (data/numbers/code — never complex-script body). Complex scripts (Thai/Vietnamese/Arabic/Tamil) need script-aware line-height; see `research/multiscript-typography.md`. Tokens: `--fx-font-ui`, `--fx-font-reading`, `--fx-font-mono`, `--fx-lh-ui`, `--fx-lh-reading`.

| Scale (web token) | size / line-height / weight | Flutter `TextTheme` |
|---|---|---|
| headline-large | 24 / 30 / 600 | `headlineSmall` (desktop) |
| title-large | 16 / 22 / 600 | `titleLarge` |
| title-medium | 14 / 20 / 600 | `titleMedium` |
| body-large | 14 / 20 / 400 | `bodyLarge` |
| body-medium (default) | 13 / 18 / 400 | `bodyMedium` |
| label-large | 13 / 18 / 500 | `labelLarge` |
| label-small (headers) | 11 / 15 / 500 UPPER | `labelSmall` |

Flutter: use `google_fonts` for Noto Sans Thai Looped / Noto Sans Thai / Noto Sans / Roboto Mono, or bundle the TTFs in `pubspec.yaml`. Set `fontFamilyFallback` per script (Noto Sans Thai/JP/Devanagari/Arabic/Tamil). Apply the **reading** face + `--fx-lh-reading` to long Thai text; the **headless** face + `--fx-lh-ui` to UI.

---

## Density & shape crosswalk (the desktop layer)

| Concept | Web token | Flutter (`FxTheme` / metrics) |
|---|---|---|
| control height compact/regular/large | `--fx-control-h-*` 28/34/42 | `FxControlSize.compact/regular/large` (28/34/42) |
| control radius | `--fx-radius-control` 4px | `FxTheme.borderRadius = 4` |
| ribbon radius | `--fx-radius-ribbon` 2px | `FxRibbonThemeData.borderRadius = 2` |
| table row height | `--fx-row-h` 30px | list/grid row metrics |
| spacing base | `--fx-space-*` (4px sub-grid on 8dp) | `EdgeInsets` multiples of 4/8 |
| ribbon expanded height | `--fx-ribbon-expanded-h` 118 | `FxRibbonDensity.regular.expandedHeight` |
| motion | `--md-sys-motion-*` (120–300ms, M3 easing) | `ThemeData` / `MotionScheme` |

---

## Component inventory (build exactly these)

Mirrors `fxComponentRegistry`. Names are identical across the DS and the Flutter package.

- **Forms:** FxButton, FxTextField, FxTextArea, FxCheckBox, FxLabel, FxStyledLabel
- **Choice:** FxRadioButton, FxRadioGroup, FxPopupMenu, FxComboBox, FxLookupComboBox, FxSlider, FxColorPicker
- **Date/time:** FxDateTimePicker
- **Navigation:** FxSegmentedButton, FxTabPanel, FxPagePanel, FxCardContainer, FxDisclosureTriangle
- **Containers:** FxGroupBox, FxSeparator
- **Feedback:** FxProgressBar, FxProgressWheel
- **Data:** FxListBox, FxGrid
- **Layout:** FxFlexLayout (+FxFlexItem), FxGridLayout (+FxGridItem)
- **Ribbon:** FxRibbonToolbar, FxRibbonDesigner, FxRibbonIconView
- **Localization:** FxLocalizationGallery
- **Web-only helper:** FxIcon (Material Symbols wrapper)

Per-component props/usage: each `components/<group>/<Name>.prompt.md` and `<Name>.d.ts`. Xojo mapping + exact Flutter widget semantics: the FxDesktop repo (`lib/src/`, `doc/`).

---

## How each agent should consume this

**Claude Code / any Agent-Skills host:** this folder doubles as a skill — `SKILL.md` has the front-matter. With the DS at `FxDesktop/design-system/`, symlink or copy it into your skills dir (or point the host at it) and invoke `fxdesktop-design`. The agent reads `readme.md` + this file, then builds.

**Codex / generic agents:** point the agent at this `design-system/` folder inside the FxDesktop repo. Instruct: *"Follow AGENTS.md and readme.md from the FxDesktop DS. Use the color/type/density crosswalk for the target platform (priority: Flutter Mobile → FxDesktop → Jaspr → Web). Build only the components in the inventory; match names to fxComponentRegistry."*

**For a Flutter task specifically:** the agent should (1) set `ColorScheme.fromSeed(#2563EB)` + `useMaterial3`, (2) register `FxTheme` / `FxRibbonThemeData` extensions with the density values above, (3) bundle the IBM Plex fonts, (4) reuse the existing `fx_desktop` package widgets — this DS tells it *how they should look and behave*, the package provides the code.

**For a web/Jaspr task:** link `styles.css`, use the CSS custom properties, and (web) mount the React components from `_ds_bundle.js` under `window.FxDesktopDS_cede2f`, or reimplement the same visuals from `components/<group>/*.jsx` as reference.
