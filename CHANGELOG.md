# Changelog

All notable changes to FxDesktop DS. Format loosely follows Keep a Changelog;
versions are date-tagged while pre-1.0 (the API and token names may still shift).

## [Unreleased]
### Added
- **Bilingual documentation (EN + TH).** Parallel `.th.md` files for `readme`, all
  `references/*`, all `research/*`, plus a `guidelines/foundations` doc. Language switcher on
  line 1 of each. Governed by `references/thai-voice.md`.
- **`guides/`** — six human-facing guides, each bilingual: `quickstart`, `principles`,
  `do-and-dont`, `composition-patterns`, `accessibility` (+ this hygiene set).
- **`references/thai-voice.md`** — Thai translation & terminology guide (the reusable
  "translation skill").
- Repo hygiene: `LICENSE` (MIT), `CHANGELOG.md`, `CONTRIBUTING.md`.

## [0.4] — 2026-07-03
### Added
- **Mobile-M3 set** — `FxFab`, `FxBottomNav`, `FxChip`; a responsive `mobile_demo` kitchen
  sink and `templates/mobile-order/`.
- **FxGrid** cell/row/**range** selection (ListBox parity).

## [0.3] — 2026-07-03
### Added
- **Kitchen Sink** harness with desktop↔touch density toggle, light/dark, dynamic-color seed.
- **The skill** — `SKILL.md` + `references/` (desktop-profile, per-platform component-behavior,
  Flutter/Jaspr/Web crosswalk).
### Changed
- **FxListBox** upgraded to source parity: crosshair, resize/auto-fit, inline edit (choice),
  TSV copy, validation, %-bars, styled text, states.
- **FxColorPicker** full HSV dialog; **FxSlider** range variant; **ribbon** 12 item types +
  contextual tabs + keytips.

## [0.2] — 2026-07-03
### Changed
- **Typography → Noto, Thai-first** (looped reading / headless UI, +25% line-height).
- **3-layer density model** (`[data-density]` compact/comfortable) + dynamic-color tonal
  palettes (`tokens/palettes.css`).

## [0.1] — 2026-07-03
### Added
- Initial system: token set, ~30 React components, foundation cards, 4 UI kits, templates,
  source-derived research docs, `SKILL.md` / `AGENTS.md`.
