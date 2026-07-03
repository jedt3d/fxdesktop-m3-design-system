**English** · [ภาษาไทย](composition-patterns.th.md)

# Composition patterns — how the pieces combine

Primitives are the vocabulary; these are the sentences. Reach for a pattern before inventing
a layout. All examples assume `data-density="compact"` unless noted.

## App shell (the canonical desktop shape)
Fixed **ribbon** on top, fixed **status bar** at the bottom, a scrollable content region
between. Scrolling lives in the content pane and inside tables — never the window.
```
┌─ ribbon (FxRibbonToolbar, fixed) ────────────┐
│ tab strip · command groups                    │
├───────────────┬───────────────────────────────┤
│ list / tree   │ content · inspector           │  ← this row scrolls
├───────────────┴───────────────────────────────┤
│ status bar (fixed)                             │
└────────────────────────────────────────────────┘
```
Start from `templates/explorer-shell/`.

## Master + inspector (two-pane)
A `FxListBox` (or tree) on the left drives a detail form on the right, built from
`FxGroupBox` + inputs. Selecting a record loads it into the inspector; edits commit on blur.
The inspector is a fixed-width column (min ~280–320px), the list flexes. This is the single
most common FxDesktop screen.

## Dense form rhythm
Group related fields in an `FxGroupBox`; stack rows with a consistent gap
(`--fx-gap-form-row`). Turn on `reserveSupportingTextSpace` across a row so fields stay
vertically aligned whether or not they show help/error text. Right-align numeric fields.
Primary action bottom-right, secondary/quiet to its left.

## Data states (always handle all four)
Every table/list renders one of: **ready · loading · empty · error**. Never show a bare
empty box. `FxListBox` has `state` built in — wire it to your fetch: spinner while loading,
a short message + optional action when empty, an icon + message on error.

## Validation
Show errors inline: a red 1.5px cell/field border **plus** an icon and a message — never
colour alone. In tables, pass `validationErrors[rowId][colId]`. Keep the row height stable
(reserve the supporting line) so the form doesn't jump as errors toggle.

## Overlays (menus, dialogs, popovers)
Tonal surface + a **tight** elevation-2/4 shadow, 6px (menu) / 8px (dialog) radius. Trap
focus while open, restore on close, Esc to dismiss. Anchor menus to their trigger and flip
when they'd overflow the viewport — don't let them clip against a panel edge.

## Selection & bulk actions
`FxListBox` multi-select (Ctrl/Cmd toggle, Shift range) + a contextual action row that
appears when ≥1 row is selected. Copy as TSV with Ctrl+C. Show the count in the status bar
("6 items · 1 selected").

## Responsive / density switch
The same screen can serve touch by flipping the wrapper to
`data-density="comfortable"` — but **desktop-only patterns (ribbon, ListBox, Grid) don't
cross over**. For a phone, swap the ribbon for an app bar + overflow, and the data table for
a list/detail or editable card list. See `templates/mobile-order/`.

---

Rules behind these: [`principles.md`](principles.md) · pitfalls: [`do-and-dont.md`](do-and-dont.md).
