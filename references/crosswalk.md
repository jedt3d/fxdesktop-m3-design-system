**English** · [ภาษาไทย](crosswalk.th.md)

# Crosswalk — Flutter / Jaspr / Web

One design, four targets. Web CSS tokens are canonical; this maps them to Flutter
(`ColorScheme`/`TextTheme`/`FxTheme`) and Jaspr. Priority: **Flutter Mobile → FxDesktop →
Jaspr → Web**. Seed: **#2563EB**.

## Color roles
Web `--md-sys-color-*` ↔ Flutter `ColorScheme` (same names, camelCase). Generate with
`ColorScheme.fromSeed(seedColor: Color(0xFF2563EB))`, or pin these brand values:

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

Semantic extras (not in `ColorScheme`): success `#16A34A`/`#3FB950`, warning `#B45309`/`#D29922`.
Table tokens ↔ `FxTheme`: gridLine `#D1D5DB`, header `#F3F4F6`, altRow `#F9FAFB`,
selection `#DBEAFE`. **Dark is the GitHub palette** — use the dark column verbatim rather
than `fromSeed(brightness: dark)` for the intended feel. Dynamic color: tonal ramps in
`tokens/palettes.css`; Flutter regenerates from the seed at runtime.

## Typography (Thai-first, multi-script)
| Web token / intent | Face | Flutter `TextTheme` |
|---|---|---|
| `--fx-font-ui` (UI/header/display) | Noto Sans Thai (headless) + Noto Sans | via `google_fonts`, headless Thai |
| `--fx-font-reading` (paragraphs) | Noto Sans Thai **Looped** + Noto Sans | reading styles; +25% line-height |
| `--fx-font-mono` (data/code) | Roboto Mono | monospace styles |
| `--fx-lh-ui` 1.4 / `--fx-lh-reading` 1.75 | line-height intents | `height:` on TextStyle |

Type scale: `--md-sys-typescale-<role>-*` ↔ `TextTheme` (`titleLarge`, `bodyMedium`,
`labelLarge`, …). Flutter: bundle Noto or use `google_fonts`; set `fontFamilyFallback` per
script (Noto Sans Thai/JP/Devanagari/Arabic/Tamil). Never tune line-height for Latin alone.
See `research/multiscript-typography.md`.

## Density & shape
| Concept | Web token | Flutter |
|---|---|---|
| control height compact/regular/large | `--fx-control-h-*` 28/34/42 | `FxControlSize` (28/34/42) / `VisualDensity.compact` |
| mobile control heights | `[data-density="comfortable"]` 40/48/56 | `VisualDensity.standard/comfortable` |
| control radius | `--fx-radius-control` 4 | `FxTheme.borderRadius = 4` |
| ribbon radius | `--fx-radius-ribbon` 2 | `FxRibbonThemeData.borderRadius = 2` |
| row height | `--fx-row-h` 30 | list/grid metrics |
| spacing | `--fx-space-*` (4px sub-grid on 8dp) | `EdgeInsets` multiples of 4/8 |
| elevation | `--md-sys-elevation-*` | `ThemeData` elevation / shadows |
| motion | `--md-sys-motion-*` 120–300ms | `MotionScheme` / durations |

## Component API
`Fx*` names are **identical** across the DS and the `fx_desktop` Flutter package (and map
to Xojo `Desktop*`/`Web*` via each descriptor's `toTemplateMap()`). Build only the 30 in
`fxComponentRegistry`. Web-only helpers: `FxIcon` (Flutter uses `Icons.*`), `FxFlexItem`,
`FxGridItem`. Preserve the JSON/generator shapes (`toJson`/`toTemplateMap`) and Xojo class
names in generated code.

Framework services to honor: **`FxUndoScope`** (app-level semantic undo — wrap the app),
**localization** (ARB EN/TH/JA/NE + `FxLocalizedText` + PO/POT bridge + QA), **lookup
providers** (Map/Enum/Db). On web these may be mocked with a note; the real contract is in
`research/fxdesktop-knowledge-map.md`.

## Jaspr (the web/Dart bridge — first-class)
Jaspr can consume **both** sides, which makes it the natural bridge:
- **Styling:** inject `styles.css` as a stylesheet (link or `@Import`), then use the CSS
  custom properties in component styles exactly like the web — including `[data-theme]` and
  `[data-density]` switches.
- **Model/logic:** reuse the Dart `ColorScheme`/`FxTheme` values and the FxDesktop data
  models (`FxRibbonDefinition`, `FxListBoxColumn`, `FxLookupProvider`, `FxUndoController`)
  directly, since Jaspr is Dart — so the ribbon/table/lookup/undo logic is shared with the
  Flutter side, while the rendering uses the CSS tokens.
- **Rule:** treat Jaspr as *desktop web* by default (`[data-density="compact"]`); switch to
  comfortable for a mobile-web target. Ribbon/ListBox/Grid remain desktop-only.

## Web / CSS-JS
Link `styles.css` (the `@import` manifest). Use `var(--md-sys-color-*)` / `var(--fx-*)`.
Mount the React components from `_ds_bundle.js` under `window.<Namespace>` (run the
design-system compiler for the exact namespace), or read `components/<group>/*.jsx` as
reference implementations. Load Material Symbols from CDN for icons.
