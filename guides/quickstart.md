**English** · [ภาษาไทย](quickstart.th.md)

# Quickstart — FxDesktop DS in 5 minutes

The fastest path from zero to an on-brand FxDesktop screen. For the full story see
[`../readme.md`](../readme.md) and [`../SKILL.md`](../SKILL.md).

## 1. Link the one stylesheet
Everything — tokens, fonts (Noto CDN), light/dark, density — ships through a single file.

```html
<link rel="stylesheet" href="styles.css">
<!-- icons (once per page) -->
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200">
```

## 2. Pick a density (desktop is the default)
Set `data-density` on any container. Desktop = mouse + keyboard; comfortable = touch.

```html
<body data-density="compact">      <!-- desktop: 28/34/42px controls -->
<div  data-density="comfortable">  <!-- touch:   40/48/56px controls -->
```

## 3. Use tokens, never raw values
Colour, size, radius, spacing all come from CSS custom properties.

```css
.card {
  background: var(--md-sys-color-surface-container-lowest);
  border: 1px solid var(--md-sys-color-outline-variant);
  border-radius: var(--fx-radius-card);      /* 8px */
  color: var(--md-sys-color-on-surface);
  padding: var(--fx-space-7);                /* 16px */
}
.value { font-family: var(--fx-font-mono); } /* numbers/data */
```

## 4. Drop in a component
Mount from the compiled bundle under the namespace `check_design_system` reports
(e.g. `window.FxDesktopDS_xxxxxx`). Every component has a `.prompt.md` next to it with a
usage snippet.

```html
<script src="_ds_bundle.js"></script>
<script type="text/babel">
  const { FxButton, FxTextField } = window.FxDesktopDS_xxxxxx;
  // <FxButton label="Save order" prominence="primary" icon="save" onClick={fn} />
</script>
```

## 5. Go dark
Add `data-theme="dark"` on `<html>` for the GitHub-style low-contrast dark theme.

```html
<html data-theme="dark">
```

## Where to look next
- **See it all live:** `ui_kits/component_harness/` (the Kitchen Sink) — every component, with density / dark / seed toggles.
- **Start a screen:** copy a `templates/<slug>/` (Explorer shell, data gallery, ribbon designer, mobile order).
- **Understand the why:** [`principles.md`](principles.md) · avoid mistakes: [`do-and-dont.md`](do-and-dont.md).
- **Ship for real (Flutter/Jaspr):** [`../references/crosswalk.md`](../references/crosswalk.md).

## The three rules you cannot break
1. **Tokens, not hex.** If a token exists, use it.
2. **Right density for the input.** Desktop dense (28/34/42) for mouse; touch (48) for fingers. Never mix.
3. **Thai-first type.** Looped font for reading, headless for UI, `+25%` line-height for Thai. See [`../research/multiscript-typography.md`](../research/multiscript-typography.md).
