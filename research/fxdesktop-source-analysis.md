**English** · [ภาษาไทย](fxdesktop-source-analysis.th.md)

# FxDesktop source analysis — the "why" behind the redesign

_Read directly from `FxDesktop/lib/src/` (Flutter). This is the ground truth that the
DS components + skill reference docs must encode. Line numbers reference the source
at the time of reading._

---

## 1. Why the common input controls were redesigned (and their full option set)

Every FxDesktop input is a **desktop-dense, form-row-aware** rework of the Material/Xojo
control. The redesign is not cosmetic — it solves real line-of-business form problems.

### Shared decoration contract (all inputs)
Source: `fx_input_decoration.dart`, `fx_form_inputs.dart`.
- `label` (floating), `hintText` (placeholder), `helpText`, `errorText`, `enabled`, `isDense: true` (desktop density — the whole reason heights drop to 28–34px).
- **`reserveSupportingTextSpace`** — the key desktop innovation. `fxEffectiveHelperText()` returns a single blank helper line when there's no help/error, so **fields in a row stay vertically aligned** even when only some show validation text. Also counter-aware (`hasCounter`). Without this, dense forms jump around as errors appear/disappear.
- Helper/error **precedence**: error text replaces helper; reserved space suppressed when a counter occupies the line.

### FxPopupMenu (fixed choice — `DesktopPopupMenu`)
- `options`, `selectedValue`, `onChanged`, `emptyText` (distinct message when zero options), guard that only shows a value if it's actually in `options`, `isExpanded`, ellipsis on long items.
- Why: a *fixed* choice with no free typing, plus an explicit empty state — Xojo parity.

### FxComboBox (editable + autocomplete — `DesktopComboBox`)
- `options` (autocomplete source), `value`/`controller` (owned or external), **three distinct callbacks**: `onChanged` (per keystroke), `onCommit` (blur/submit/pick), `onOptionSelected` (list pick). Commit-on-blur semantics mirror Xojo.
- `maxVisibleOptions` (default 6) caps the dropdown height; filter is case-insensitive `contains`.
- Why: desktop data entry needs type-ahead *and* free text, with a clear "committed" moment for validation/lookup.

### FxSlider (`DesktopSlider`) — has a RANGE variant
Source: `fx_choice_controls.dart`.
- Single: `value`, `min`, `max`, `divisions`, `onChanged`, **`onChangeStart`**, `onChangeEnd`, `valueLabel`.
- **`FxSlider.range`**: `RangeValues rangeValue`, `onRangeChanged`, `onChangeStartRange`, `onChangeEndRange` — a two-thumb range slider. _(Our React version lacks range + onChangeStart — upgrade needed.)_

### FxRadioGroup / FxRadioButton
- `FxRadioOption<T>{value,label,enabled}`, `orientation` (vertical/horizontal-wrap), `spacing`, generic `<T>` value type, per-option enable.

### FxDateTimePicker (`DesktopDateTimePicker`)
Source: `fx_datetime_controls.dart`.
- `mode`: date / time / dateTime. `nullable` (shows a **clear (×)** suffix when set), `firstDate`/`lastDate`/`currentDate` bounds, `helpText`/`errorText`/`reserveSupportingTextSpace`.
- **Injectable `datePicker`/`timePicker` delegates** (for tests / custom pickers). Renders as a button-like `InputDecorator` field, not a raw text box. Time mode preserves the date part. Time picker opens in `inputOnly` entry mode (keyboard-first).

### Serialization pattern (generator-first)
Many controls expose **`toTemplateMap()`** with `component`, `xojo_desktop_class`, `xojo_web_class`, and all props — because FxDesktop is a **code generator / design tool**, not just a widget set. The DS + skill must preserve these names and the JSON shape.

---

## 2. FxListBox — the line-of-business table (read line by line)

Source: `fx_tables.dart` (4636 lines). This is the centerpiece. `FxListBox` = row-oriented
record table (`DesktopListBox`/`WebListBox`); `FxGrid` = cell-oriented grid (`DesktopGrid`).

### Column model — `FxListBoxColumn`
- `id`, `caption`, `width` (**`FxColumnWidth.fixed|fraction|remaining`** — a sealed sizing strategy, JSON-serializable), `minWidth` (default 48), `alignment` (leading/center/trailing).
- `editable`, `visible`, `sortable`.
- **`type`: `FxCellType`** sealed — `text` / `boolean` (checkbox in cell) / `choice(options)` (dropdown editor) / `lookup(provider)` (DB lookup editor with display value).
- **`lineWrap`** — auto-wrap long text (row height grows to fit; overridable at runtime).
- **`supportStyledText`** — inline rich text in cells: both `<b>/<i>/<u>` tags AND markdown `**bold** *italic* ~underline~` (`_parseStyledText`).
- **`cellRenderer`** — custom builder `(context,rowId,colId,value,isSelected,isHovered)`.
- **`hasActionButton` / `actionIcon` / `onActionPressed`** — an ellipsis/action button inside the cell editor (e.g. open a picker dialog).
- **`inputMask`** — `#`=digit, `A`=letter, `*`=any (`FxMaskTextInputFormatter`, with `unmask`/`applyMask`).

### Row model — `FxListBoxRow`
- `id`, `cells` (map by column id), `enabled`, per-row `height`, `rowTag` (metadata).

### Behaviors (the redesign that makes it "line of business")
1. **Column sizing:** fixed/fractional/remaining; drag the 8px header edge handle (`resizeLeftRight` cursor) to resize; **double-tap the handle to auto-fit**.
2. **Auto-fit** (`_autoFitColumn`): measures header (w600 +16, +20 if sortable) and every cell (`TextPainter`), takes the max +4, clamps `[minWidth, 1000]`. **If the needed width exceeds 50% of the viewport, it caps at 50% AND auto-enables `lineWrap`** for that column. Undo-integrated.
3. **Auto-wrap + dynamic row height** (`_getRowHeight`): wrapped columns measure text at column width and grow the row; supports styled text in the measurement.
4. **Crosshair highlight** (`_getHighlightCellColor`): the selected cell's **entire row and column** get an Excel-style tint — base color shifted toward primary hue if near-grey, saturation +0.20, lightness nudged. This is the "related column/row of the selected cell." Active row/col also get a border (`_borderDecoration`).
5. **Cell editing:** double-click or Enter to edit. Editors switch by `type`: masked/plain `TextField`, `choice` dropdown, `lookup` combo (hosted in the global Overlay), boolean = direct checkbox. **Tab commits and moves to the next editable cell** (skips boolean; wraps to next row) via `_commitAndMoveToNext`. Escape cancels. Scrolling cancels the edit. Blur commits.
6. **Selection:** none / single / multiple. Multiple supports **Ctrl/Cmd-click toggle** and **Shift-click range**. Keyboard: ↑/↓, Home/End move selection (skipping disabled rows); Shift+arrows extend.
7. **Clipboard:** **Ctrl+C** copies selected rows as TSV; **Ctrl+V** pastes TSV into editable cells starting at the selection (multi-row/col, parses booleans), as a single **undo batch**.
8. **Undo/redo:** every mutation (edit, paste, auto-fit) commits an `FxUndoAction` to `FxUndoScope` with a localized label.
9. **Validation:** `validationErrors[rowId][colId]` → red 1.5px cell border + error icon + tooltip.
10. **Conditional formatting:** `cellBackgroundColorBuilder(rowId,colId,value)` blends over selection.
11. **Percentage bars:** any cell value ending in `%` renders a 5px primary progress bar along the cell bottom (`_parsePercentage`).
12. **Implicit checkboxes:** a cell whose value is the string `"true"`/`"false"` auto-renders a checkbox even without a boolean column (`_isImplicitCheckbox`).
13. **Smart alignment:** numeric columns auto right-align even if declared leading (`_isNumericColumn`/`_getResolvedAlignment`).
14. **Row reordering:** `allowRowReordering` injects a drag-handle column; `Draggable`/`DragTarget` with above/below drop detection and a 2.5px drop indicator; `onRowReordered(old,new)`.
15. **Table states:** `ready` / `loading` (spinner) / `empty` (placeholder) / `error` (icon + message) — first-class, with overridable placeholder widgets.
16. **Chrome:** sticky header (`pinnedRowCount: 1`), dual interactive scrollbars, focus ring (1.5px primary border when focused), alternating row background, hover row highlight.
17. **A11y:** per-cell `Semantics` with row/column/value labels; header announces sortable + sort direction.
18. **Generator:** `toTemplateMap()` emits `FxListBox` + Xojo class names + full column/row JSON.

### FxGrid — cell-oriented sibling
- Selection modes: **none / cell / row / range** (`FxGridCellRange{startRow,startCol,endRow,endCol}`).
- Same column/row/type model, auto-fit, styled text, masks, validation, reorder.
- Registers each cell's `BuildContext` (`_GridCellWrapper`) so range selection can compute geometry. `showHeaders` toggle. `cellTags` per-cell metadata.

---

## 3. What our current React DS is MISSING vs source (upgrade backlog)

Our components are a good first pass but **thin** next to the source. To satisfy "all
options must be included," the web components need these additions:

**Inputs**
- `reserveSupportingTextSpace` on ALL inputs (we have it on some) — critical for form-row alignment.
- FxComboBox: `maxVisibleOptions`, external controller support, the 3-callback commit model.
- **FxSlider: range variant + `onChangeStart`.**
- FxDateTimePicker: `nullable` clear button, `firstDate/lastDate/currentDate`.

**FxListBox / FxGrid (the big one)**
- `FxColumnWidth` fixed/fraction/remaining sizing.
- Column **resize** (drag handle) + **double-tap auto-fit** (with 50%-cap → auto-wrap).
- **auto-wrap + dynamic row height.**
- **Crosshair** active-row/column highlight.
- Cell types: **choice** dropdown + **lookup** editors (we only have text/boolean).
- **Tab-to-next-cell** editing traversal; Escape/blur/scroll commit rules.
- **Copy/paste TSV**, **undo/redo**, **validation errors**, **conditional bg**, **percentage bars**, **implicit checkboxes**, **smart numeric alignment**.
- **Row reordering**, **table states** (loading/empty/error), sticky header + focus ring.
- `inputMask`, `supportStyledText`, `cellRenderer`, cell **action button**.
- FxGrid: cell/row/**range** selection.

**Everywhere**
- Preserve `toTemplateMap()`/`toJson()` shapes + Xojo class names in docs (generator-first).
- Undo scope concept (`FxUndoScope`) — document as a pattern even if the web mock stubs it.

---

## 4. Implications for the plan

- The **Kitchen Sink** must exercise these ListBox/Grid features explicitly (resize, auto-fit, crosshair, inline edit with choice/lookup, paste, validation, %bars, reorder, states) — that is what makes it a real "hard proof."
- The **skill reference doc** `component-catalog-fx.md` must document every option above, with the JSON/generator shape.
- Per the user: **ListBox and the ribbon are desktop-only** — never rendered on mobile. ListBox cell rendering/editing *concepts* may inspire a separate mobile design later, but not by shrinking this control.
