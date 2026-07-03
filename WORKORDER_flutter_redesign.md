# Work order — reimplement FxDesktop against FxDesktop DS (new branch, DO NOT merge)

**Executor:** Claude Code, in a local clone of **`jedt3d/FxDesktop`** (Flutter).
**Driver / source of truth:** the **FxDesktop DS** skill (`jedt3d/fxdesktop-m3-design-system`) —
read `SKILL.md`, then `references/crosswalk.md`, `references/component-behavior.md`,
`references/desktop-profile.md`, and `research/*`. Point the skill at the target repo.

## Guardrails (non-negotiable)
- **New branch only:** `git checkout -b redesign/ds-v2`. **Never merge to `main`.** A **draft PR** is the ceiling.
- **Preserve ALL functionality.** This is a **visual + theme re-skin to the DS spec, not a logic rewrite.**
  Keep intact: every widget's public API + behavior, `FxUndoScope`/`FxUndoController` (semantic undo),
  localization (ARB EN/TH/JA/NE + `FxLocalizedText` + PO/POT bridge), the `.ribbon` model, lookup
  providers (Map/Enum/Db), and all `toJson`/`toTemplateMap` + Xojo class mappings.
- If a DS visual conflicts with existing behavior, **keep the behavior and flag it in the PR.**

## Steps
1. **Baseline:** on `main`, `flutter analyze` + `flutter test` green. Then branch.
2. **Theme:** `ThemeData(useMaterial3: true, colorScheme: ColorScheme.fromSeed(seedColor: Color(0xFF2563EB)))`.
   Register `FxTheme` (controlSize 28/34/42, borderRadius 4, controlPadding 10h, grid colors) and
   `FxRibbonThemeData` (borderRadius 2) with the values in `references/crosswalk.md`. Dark = the
   **GitHub-style** dark column (verbatim), not `fromSeed(brightness: dark)`.
3. **Fonts:** `google_fonts` — **Noto Sans Thai** (UI/headless), **Noto Sans Thai Looped** (reading),
   **Noto Sans** (Latin), **Roboto Mono** (data). Set `fontFamilyFallback` per script (Thai/JP/Devanagari/
   Arabic/Tamil). Reading roles get **+~25% line-height**. See `research/multiscript-typography.md`.
4. **Density:** desktop = `VisualDensity.compact`; expose a comfortable (mobile/touch) profile toggle.
5. **Per component (the bulk):** for each `Fx*` widget in `lib/src/`, align visuals — padding, radii,
   colors, hover/press/focus, focus ring — to `references/component-behavior.md` and the DS component
   under `components/<group>/`. **Keep the widget's logic and API.** Cross-check each against the DS
   cards / Kitchen Sink (desktop + mobile).
6. **Ribbon:** match the DS `FxRibbonToolbar` — 12 item types, contextual tabs (accent), keytips,
   collapse/expand.
7. **Verify:** `flutter analyze` + `flutter test` green; run the example app; visually diff key screens
   against the DS **Kitchen Sink** (desktop) and **Mobile Order** template (touch).
8. **Version:** bump `pubspec.yaml` (e.g. `0.7.0-ds`) + CHANGELOG: "Reskinned to FxDesktop DS — M3
   desktop profile, Thai-first, dynamic color."
9. **Commit on the branch, push, open a DRAFT PR. Do not merge.**

## Audit (before the PR)
Run the **desktop-profile audit** (`references/desktop-profile.md`): M3 **foundation** conformance
(color roles, type-scale relationships, contrast, keyboard focus) **+ declared density deviations**
(28/34/42, radii 2/4, 24px pointer hit-floor). Audit any **mobile** screens against strict M3.
List results in the PR description.

## Handoff order
1. Clone/checkout `jedt3d/FxDesktop`, branch `redesign/ds-v2`.
2. Make the FxDesktop DS skill available (subtree/copy or point Claude Code at the DS repo).
3. Work steps 1–9. Keep the PR **draft**; a human reviews before any merge.
