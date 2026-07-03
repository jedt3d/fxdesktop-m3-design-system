---
name: fxdesktop-design
description: Use this skill to generate well-branded interfaces and assets for FxDesktop, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping. FxDesktop is a Material 3 design system tuned for desktop — dense controls, mouse + keyboard, ribbon toolbars, and data grids.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

**Building production code for a real platform?** Read **AGENTS.md** first — it has the per-platform crosswalk (color / type / density) and the platform priority: **Flutter Mobile → Flutter FxDesktop → Jaspr → Web/CSS/JS**. It maps every web token to its Flutter `ColorScheme` / `TextTheme` / `FxTheme` equivalent and tells Codex / Claude Code how to consume this system.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

Key facts to load first:
- **styles.css** is the single entry point (an `@import` manifest). Link it; everything downstream (tokens, fonts) comes with it.
- **Density is the point.** FxDesktop is desktop Material 3: control heights 28/34/42px, radii 2px (ribbon) / 4px (controls), body text 13–14px. Do not use mobile 48dp targets or fully-rounded buttons.
- **Type (Thai-first, Noto):** Noto Sans Thai (UI/headless) + Noto Sans (Latin) for UI; **Noto Sans Thai Looped** (reading/"head") for paragraphs with +~25% line-height; Roboto Mono for data/code. Never tune line-height for Latin alone — complex scripts stack marks. See `research/multiscript-typography.md`.
- **Color:** seed `#2563eb`. Use `--md-sys-color-*` roles and `--fx-*` semantic aliases (grid/ribbon/state) — never hardcode hex. Light + dark via `[data-theme="dark"]`.
- **Icons:** Material Symbols Outlined from CDN via `FxIcon`.
- **Components** mount from the compiled bundle (`_ds_bundle.js`) under the `window` namespace reported by the design-system compiler; see any card in `components/*/` for the exact scaffold (React 18 + Babel pinned tags, then destructure the namespace).
- **Copy:** terse, sentence case, no emoji, tool-like. Numbers in mono.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

Source of truth is the FxDesktop Flutter library (<https://github.com/jedt3d/FxDesktop>) and the Material 3 skill it adapts (<https://github.com/jedt3d/material-3-skill>) — explore them for exact widget behavior and metrics.
