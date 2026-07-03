import React from 'react';
import { FxIcon } from '../core/FxIcon.jsx';

/**
 * FxGrid — dense, cell-oriented data grid comparable to Xojo DesktopGrid.
 * columns: [{id, caption, width, align, editable, type}]. rows: [{id, cells}].
 * Cell selection, double-click inline editing (text/number), boolean toggle
 * cells, alternating rows, gridlines. Distinct from the CSS-like FxGridLayout.
 */
export function FxGrid({
  columns = [],
  rows = [],
  height = 220,
  onCellChange,
  style = {},
  ...rest
}) {
  const [data, setData] = React.useState(rows);
  const [selCell, setSelCell] = React.useState(null); // {r,c}
  const [editing, setEditing] = React.useState(null);
  React.useEffect(() => setData(rows), [rows]);

  const gridCols = columns.map((c) => (c.width ? c.width + 'px' : 'minmax(90px,1fr)')).join(' ');

  const setCell = (ri, colId, value) => {
    setData((d) => d.map((row, i) => i === ri ? { ...row, cells: { ...row.cells, [colId]: value } } : row));
    onCellChange && onCellChange({ rowId: data[ri].id, columnId: colId, value });
  };

  return (
    <div style={{
      height, display: 'flex', flexDirection: 'column',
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
              const isSel = selCell && selCell.r === ri && selCell.c === ci;
              const isEditing = editing && editing.r === ri && editing.c === ci;
              return (
                <div key={c.id}
                  onClick={() => { setSelCell({ r: ri, c: ci }); if (isBool && c.editable !== false) setCell(ri, c.id, !v); }}
                  onDoubleClick={() => { if (!isBool && c.editable !== false) setEditing({ r: ri, c: ci }); }}
                  style={{
                    position: 'relative', padding: isEditing ? 0 : '0 10px', height: 'var(--fx-row-h)',
                    display: 'flex', alignItems: 'center', justifyContent: isBool ? 'center' : c.align === 'right' ? 'flex-end' : 'flex-start',
                    borderRight: '1px solid var(--fx-grid-line)', cursor: c.editable === false ? 'default' : 'cell',
                    background: isSel ? 'var(--fx-grid-selection-bg)' : 'transparent',
                    color: isSel ? 'var(--fx-grid-selection-fg)' : 'var(--md-sys-color-on-surface)',
                    boxShadow: isSel ? 'inset 0 0 0 1px var(--md-sys-color-primary)' : 'none',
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
