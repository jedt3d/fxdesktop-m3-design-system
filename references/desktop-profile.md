**English** · [ภาษาไทย](desktop-profile.th.md)

# Desktop profile — why Material 3 works on desktop, and how

FxDesktop DS is Material 3, retuned for mouse + keyboard. This doc is the spec for the
**desktop layer** and the audit posture. It is a *profile on top of* M3, never a fork.

## The three-layer model (nothing is overridden)

**Layer 1 — Foundation (shared by every platform).** Color roles + tonal system +
**dynamic color**, the type-scale *relationships*, elevation model, state layers
(hover/press/focus), shape *scale*, motion easing. Platform-agnostic. Pure M3.

**Layer 2 — Mobile metrics (M3 touch defaults, kept intact).** 48dp targets, 40–56dp
control heights, comfortable density, large/full radii, bottom nav / rail / drawer.
Strict Material 3. On web: `[data-density="comfortable"]`. In Flutter:
`VisualDensity.standard`/`comfortable`. **Not overridden — a pristine sibling layer.**

**Layer 3 — Desktop metrics (additive, mouse + keyboard).** 28/34/42px controls,
compact density, 2–4px radii, ribbon, multi-pane + inspector, 24px pointer hit-floor,
focus rings, keytips, right-click, resize cursors. On web: `[data-density="compact"]`
(the default here). In Flutter: `VisualDensity.compact` + the `FxTheme`/`FxRibbonThemeData`
extensions.

Both metric layers sit on the same Layer 1. An agent selects Layer 2 **or** Layer 3 by
target platform. Nothing in Layer 1 changes.

## Why M3 is useful on desktop
M3 is two separable layers: **foundations** (semantics — reuse 100%) and **metrics**
(touch-tuned defaults — the part you retune). The desktop deviations are only density,
radii, and the GitHub-style dark palette. The retuning is not arbitrary: a mouse pointer
is ~1px precise, so by Fitts's law it reliably hits far smaller targets than a fingertip
(~9mm). Every desktop OS reflects this — Windows Fluent, macOS AppKit, VS Code, the Office
ribbon all sit around 24–34px control heights. FxDesktop's 28/34/42 are the
mouse-appropriate equivalent of M3's 40/48/56, and match the FxDesktop Flutter source
(`FxControlSize`). Flutter even provides the lever: `VisualDensity` + window size classes.

The **ribbon** is a desktop command/navigation *pattern* composed from M3 primitives
(buttons, tabs, dividers, state layers, color roles) — parallel to how bottom-nav is a
mobile pattern. Foundations shared; the navigation pattern swaps per platform.

## Accessibility
WCAG 2.5.8 (pointer) sets a **24px minimum** target and explicitly accounts for
mouse/desktop, so the desktop profile's small controls are standards-defensible. Touch
surfaces keep 44–48px. Both are documented; neither weakens the other. Keyboard focus
(2px `--fx-focus-ring`) is mandatory on every interactive control.

## Density tokens (the switch)
`data-density` on any container selects the metric layer without touching the foundation:
- `[data-density="compact"]` → 28/34/42, radius 4, 24px hit-floor, 10px control padding.
- `[data-density="comfortable"]` → 40/48/56, radius 8, 48px hit-floor, 16px padding.
Components read `--fx-control-h`, `--fx-row-h`, `--fx-radius-control`, `--fx-min-hit`,
`--fx-pad-control-x`, so switching the attribute reflows every control. See
`tokens/density.css`.

## Audit posture (pass M3 compliance where it applies)
Run **two profiles**, so both platforms pass their own bar:
- **Mobile audit** = strict Material 3 (unchanged). Mobile code audited here passes.
- **Desktop audit** = M3 **foundation** conformance **+ declared deviations**: heights
  28/34/42, radii 2/4, hit-floor relaxed 48dp→24px for pointer. Desktop code audited here
  passes.
- **Never deviates, either way** (fails the audit if broken): color-role usage (no
  hardcoded hex), semantic-token usage, type-scale relationships, contrast, keyboard focus.

Honest limitation: desktop code checked against *strict mobile* M3 fails **by design**
(28 ≠ 48). It passes the **desktop-profile** audit. The audit must know which profile
applies — pick it from the target platform.

## Dynamic color
M3 generates color from a seed via HCT tonal palettes (tones 0–100 per key color); roles
map to tones (light `primary`=tone-40, `primary-container`=tone-90; dark flips to 80/30).
FxDesktop seeds from **#2563EB**. Flutter: `ColorScheme.fromSeed(seedColor: Color(0xFF2563EB))`
at runtime (Material You). Web/Jaspr: the ramps live in `tokens/palettes.css`; re-seed by
swapping a ramp. The Kitchen Sink's seed picker demonstrates live re-skinning.
