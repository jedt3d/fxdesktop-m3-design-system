# FxGrid

Dense, cell-oriented data grid (Xojo `DesktopGrid`). Desktop-only. Sibling to the row-oriented `FxListBox`.

```jsx
<FxGrid
  columns={[
    { id: 'sku', caption: 'SKU', width: 90, mono: true, editable: false },
    { id: 'item', caption: 'Item', editable: true },
    { id: 'qty', caption: 'Qty', type: 'number', width: 70, align: 'right', editable: true },
    { id: 'on', caption: 'On', type: 'boolean', width: 54, editable: true },
  ]}
  rows={rows}
  selectionMode="range"
  onCellChange={(e) => save(e)}
  onSelectionChange={(sel) => console.log(sel.mode, sel.anchor, sel.focus)}
/>
```

**Selection:** `none` · `cell` · `row` · **`range`** — drag a rectangle or Shift-click to extend; the focus cell keeps a primary ring, the selection fills with `--fx-grid-selection-bg`. **Editing:** double-click a text/number cell (Enter commits, Esc cancels); click a boolean cell to toggle. Alternating rows, gridlines, mono numerics.

Modeled-with-note (Flutter source): the source `FxGrid` adds sortable headers, auto-fit, validation, and `FxGridCellRange` model — see `research/fxdesktop-knowledge-map.md` §7. Use `FxListBox` for the fuller record-table behavior.
