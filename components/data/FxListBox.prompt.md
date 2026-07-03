# FxListBox

Dense, row-oriented record table (Xojo `DesktopListBox`), upgraded to the full FxDesktop line-of-business behavior. The centerpiece data control — desktop-only (never render on mobile).

```jsx
<FxListBox
  columns={[
    { id: 'order', caption: 'Order', width: 74, mono: true, editable: false },
    { id: 'customer', caption: 'Customer', width: 160, editable: true },
    { id: 'status', caption: 'Status', width: 120, type: 'choice', options: ['Open','Shipped'], editable: true },
    { id: 'progress', caption: 'Progress', width: 100 },        // value "62%" → progress bar
    { id: 'approved', caption: '✓', width: 46, type: 'boolean', editable: true },
    { id: 'note', caption: 'Note', width: 160, supportStyledText: true, lineWrap: true },
  ]}
  rows={[{ id: 'o1', cells: { order: '1001', customer: 'Omega SA', status: 'Open', progress: '62%', approved: true, note: '**Rush**' } }]}
  selectedIds={sel} selectionMode="multi"
  validationErrors={{ o3: { total: 'Required' } }}
  onSelectionChange={setSel} onCellEdited={commit}
/>
```

**Behaviors:** sortable headers · single/multi selection (Ctrl/Cmd-click toggle, Shift-click range) · keyboard ↑/↓ + Enter-to-edit · **crosshair** active-row/column highlight · column **resize** (drag header edge) + **double-click auto-fit** (50%-cap → auto-wrap) · **auto-wrap** dynamic row height (`lineWrap`) · inline **editing** by `type` (text / number / `choice` dropdown / `boolean` checkbox) with **Tab-to-next-cell** · **⌘/Ctrl+C** copies selected rows as TSV · **validation errors** (red border + icon + tooltip) · **conditional** cell colors (`cellBackgroundColorBuilder`) · **percentage bars** (value ending `%`) · **implicit checkbox** (`"true"`/`"false"`) · smart numeric right-align · **styled** cell text (`<b>/<i>/<u>` + `**bold** *italic* ~underline~`) · **states** ready/loading/empty/error.

**Modeled-with-note** (Flutter-only in source): app-level semantic undo (source wraps edits in `FxUndoScope`); DB lookup cell editor (source `FxLookupComboBox` → here a `choice` editor); row drag-reorder; input masks. See `research/fxdesktop-knowledge-map.md` §7 for the full Flutter contract.
