**English** · [ภาษาไทย](accessibility.th.md)

# Accessibility — the desktop-profile checklist

FxDesktop's dense controls are standards-defensible, but only if these hold. Run this list
per screen. Foundation rules (contrast, focus, roles) never bend; density rules follow the
active profile.

## Targets (pointer vs touch)
- **Desktop (compact):** 24px minimum interactive target — meets **WCAG 2.5.8 (pointer)**,
  which explicitly covers mouse/desktop. Small controls are fine *because* the input is a
  ~1px pointer.
- **Touch (comfortable):** 44–48px minimum — the mobile floor. Never ship a 24px tap target
  to a phone.
- Icon-only buttons keep a 24px (desktop) / 44px (touch) hit area even when the glyph is 16–18px.

## Keyboard (mandatory, every control)
- Every interactive element is **reachable and operable by keyboard**; logical tab order.
- Visible **2px focus ring** (`--fx-focus-ring`) — never remove the outline.
- Ribbon supports **keytips**; ListBox/Grid support arrow/Home/End/Tab traversal and Esc to cancel.
- Menus/dialogs trap focus while open and restore it on close.

## Colour & contrast
- Body/label text meets **≥ 4.5:1**; large text and UI glyphs **≥ 3:1**. The token pairs
  (`on-surface` on `surface`, `on-primary` on `primary`, …) are chosen to pass — keep the pairs.
- **Never signal state by colour alone.** Validation shows an icon + text, not just a red
  border. Selection uses a background *and* a border/checkmark.
- Verify both `data-theme` values — the GitHub dark palette is intentionally low-contrast, so
  re-check text there.

## Motion
- Fast utility motion only (120–200ms). Honour `prefers-reduced-motion` — the only looping
  element is `FxProgressWheel`; everything else animates state transitions, not decoration.

## Content & semantics
- Use real semantic elements/roles (`button`, `role="radiogroup"`, `aria-selected`, table
  semantics). ListBox/Grid expose per-cell row/column/value labels; headers announce sort.
- Label every field; don't rely on placeholder as the only label.
- Icons that carry meaning need an accessible name; decorative icons are `aria-hidden`.

## Language & script
- Set `lang` correctly (`lang="th"`) so the right font and line-breaking apply.
- Thai/complex-script text uses the reading face + `+25%` line-height so marks never clip —
  a clipped tone mark is an accessibility failure, not a cosmetic one.
- RTL (if Arabic is added) requires full layout mirroring, not just a font swap.

## Per-screen checklist
1. Tab through everything — reachable, visible focus, logical order?
2. Operable with keyboard only (no mouse)?
3. Contrast passes in **both** themes?
4. State conveyed by more than colour?
5. Targets meet the **active profile's** minimum (24 desktop / 48 touch)?
6. Thai renders with no clipped marks at the set line-height?
7. `prefers-reduced-motion` respected?
