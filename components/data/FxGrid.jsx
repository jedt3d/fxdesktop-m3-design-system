import React from 'react';
import { FxIcon } from '../core/FxIcon.jsx';

/**
 * FxGrid — dense, cell-oriented data grid (Xojo DesktopGrid). Selection modes:
 * none | cell | row | range (drag or Shift-click a rectangle). Double-click to
 * inline-edit (text/number), click a boolean cell to toggle. Alternating rows,
 * gridlines, mono numerics. Distinct from the CSS-like FxGridLayout.
 */
export function FxGrid({
  columns = [],
  rows = [],
  height = 220,
  selectionMode = 'cell',
  onCellChange,
  onSelectionChange,
  style = {},
  ...rest
}) {
  const [data, setData] = React.useState(rows);
  const [anchor, setAnchor] = React.useState(null); // {r,c}
  const [focus, setFocus] = React.useState(null);   // {r,c}
  const [editing, setEditing] = React.useState(null);
  const dragging = React.useRef(false);
  React.useEffect(() => setData(rows), [rows]);
  React.useEffect(() => {
    const up = () => {
      if (dragging.current && onSelectionChange && anchor && focus) {
        onSelectionChange({ mode: selectionMode, anchor, focus });
      }
      dragging.current = false;
    };
    window.addEventListener('mouseup', up);
    return () => window.removeEventListener('mouseup', up);
  }, [anchor, focus, selectionMode, onSelectionChange]);

  const gridCols = columns.map((c) => (c.width ? c.width + 'px' : 'minmax(90px,1fr)')).join(' ');

  const setCell = (ri, colId, value) => {
    setData((d) => d.map((row, i) => i === ri ? { ...row, cells: { ...row.cells, [colId]: value } } : row));
    onCellChange && onCellChange({ rowId: data[ri].id, columnId: colId, value });
  };

  const rangeOf = () => {
    if (!anchor || !focus) return null;
    return { r0: Math.min(anchor.r, focus.r), r1: Math.max(anchor.r, focus.r), c0: Math.min(anchor.c, focus.c), c1: Math.max(anchor.c, focus.c) };
  };
  const inSel = (ri, ci) => {
    if (selectionMode === 'none' || !focus) return false;
    if (selectionMode === 'cell') return focus.r === ri && focus.c === ci;
    const g = rangeOf(); if (!g) return false;
    if (selectionMode === 'row') return ri >= g.r0 && ri <= g.r1;
    return ri >= g.r0 && ri <= g.r1 && ci >= g.c0 && ci <= g.c1; // range
  };
  const isFocus = (ri, ci) => focus && focus.r === ri && focus.c === ci;

  const startSel = (ri, ci, shift) => {
    if (selectionMode === 'none') return;
    dragging.current = true;
    if (shift && anchor) setFocus({ r: ri, c: ci });
    else { setAnchor({ r: ri, c: ci }); setFocus({ r: ri, c: ci }); }
  };
  const extendSel = (ri, ci) => {
    if (dragging.current && selectionMode !== 'cell' && selectionMode !== 'none') setFocus({ r: ri, c: ci });
  };

  return (
    <div style={{
      height, display: 'flex', flexDirection: 'column', userSelect: 'none',
      border: '1px solid var(--fx-grid-line)', borderRadius: 'var(--fx-radius-control)', overflow: 'hidden',
      fontFamily: 'var(--md-sys-typescale-font-plain)', fontSize: 'var(--md-sys-typescale-body-medium-size)',
      background: 'var(--md-sys-color-surface-container-lowest)', ...style,
    }} {...rest}>
      <div style={{ display: 'grid', gridTemplateColumns: gridCols, background: 'var(--fx-grid-header-bg)', borderBottom: '1px solid var(--fx-grid-line)', flex: 'none' }}>
        {columns.map((c) => (
          <div key={c.id} style={{
            padding: '0 10px', height: 'var(--fx-header-h)', display: 'flex', alignItems: 'center',
            justifyContent: c.align === 'right' ? 'flex-end' : 'flex-start',
            fontSize: 11, fontWeight: 600, letterSpacing: '.3px', textTransform: 'uppercase',
            color: 'var(--md-sys-color-on-surface-variant)', borderRight: '1px solid var(--fx-grid-line)',
            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
          }}>{c.caption}</div>
        ))}
      </div>
      <div style={{ overflowY: 'auto', flex: 1 }}>
        {data.map((row, ri) => (
          <div key={row.id} style={{ display: 'grid', gridTemplateColumns: gridCols, background: ri % 2 ? 'var(--fx-grid-row-alt-bg)' : 'transparent', borderBottom: '1px solid var(--fx-grid-line)' }}>
            {columns.map((c, ci) => {
              const v = row.cells[c.id];
              const isBool = c.type === 'boolean' || typeof v === 'boolean';
              const sel = inSel(ri, ci);
              const focused = isFocus(ri, ci);
              const isEditing = editing && editing.r === ri && editing.c === ci;
              return (
                <div key={c.id}
                  onMouseDown={(e) => { startSel(ri, ci, e.shiftKey); }}
                  onMouseEnter={() => extendSel(ri, ci)}
                  onClick={() => { if (isBool && c.editable !== false) setCell(ri, c.id, !v); }}
                  onDoubleClick={() => { if (!isBool && c.editable !== false) setEditing({ r: ri, c: ci }); }}
                  style={{
                    position: 'relative', padding: isEditing ? 0 : '0 10px', height: 'var(--fx-row-h)',
                    display: 'flex', alignItems: 'center', justifyContent: isBool ? 'center' : c.align === 'right' ? 'flex-end' : 'flex-start',
                    borderRight: '1px solid var(--fx-grid-line)', cursor: c.editable === false ? 'default' : 'cell',
                    background: sel ? 'var(--fx-grid-selection-bg)' : 'transparent',
                    color: sel ? 'var(--fx-grid-selection-fg)' : 'var(--md-sys-color-on-surface)',
                    boxShadow: focused ? 'inset 0 0 0 1px var(--md-sys-color-primary)' : 'none',
                    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                    fontFamily: (typeof v === 'number' || c.type === 'number' || c.mono) ? 'var(--fx-font-mono)' : 'inherit',
                  }}>
                  {isEditing ? (
                    <input autoFocus defaultValue={v}
                      onBlur={(e) => { setCell(ri, c.id, c.type === 'number' ? Number(e.target.value) : e.target.value); setEditing(null); }}
                      onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur(); if (e.key === 'Escape') setEditing(null); }}
                      style={{ width: '100%', height: '100%', border: '2px solid var(--md-sys-color-primary)', outline: 'none', padding: '0 8px', font: 'inherit', fontSize: 'var(--md-sys-typescale-body-medium-size)', background: 'var(--fx-control-bg)', color: 'var(--md-sys-color-on-surface)', boxSizing: 'border-box' }} />
                  ) : isBool ? (
                    v ? <FxIcon name="check_box" size={17} color="var(--md-sys-color-primary)" /> : <FxIcon name="check_box_outline_blank" size={17} color="var(--md-sys-color-outline)" />
                  ) : v}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
