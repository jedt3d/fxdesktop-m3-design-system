import React from 'react';
import { FxIcon } from '../core/FxIcon.jsx';

/* ---------- helpers ---------- */

// Inline styled text: <b>/<i>/<u> tags AND markdown **bold** *italic* ~underline~
function renderStyled(text) {
  if (text == null) return '';
  const s = String(text);
  if (!/[<*~]/.test(s)) return s;
  const out = [];
  let i = 0, b = false, it = false, u = false, buf = '';
  const flush = () => {
    if (!buf) return;
    out.push(
      <span key={out.length} style={{ fontWeight: b ? 600 : undefined, fontStyle: it ? 'italic' : undefined, textDecoration: u ? 'underline' : undefined }}>{buf}</span>
    );
    buf = '';
  };
  const starts = (t) => s.startsWith(t, i);
  while (i < s.length) {
    if (starts('<b>')) { flush(); b = true; i += 3; }
    else if (starts('</b>')) { flush(); b = false; i += 4; }
    else if (starts('<i>')) { flush(); it = true; i += 3; }
    else if (starts('</i>')) { flush(); it = false; i += 4; }
    else if (starts('<u>')) { flush(); u = true; i += 3; }
    else if (starts('</u>')) { flush(); u = false; i += 4; }
    else if (starts('**')) { flush(); b = !b; i += 2; }
    else if (starts('~')) { flush(); u = !u; i += 1; }
    else if (s[i] === '*') { flush(); it = !it; i += 1; }
    else { buf += s[i]; i += 1; }
  }
  flush();
  return out;
}

function parsePercentage(v) {
  if (v == null) return null;
  const s = String(v).trim();
  if (!s.endsWith('%')) return null;
  const n = parseFloat(s.slice(0, -1));
  return isNaN(n) ? null : Math.max(0, Math.min(100, n));
}

function isImplicitCheckbox(v) {
  if (typeof v === 'boolean') return true;
  const s = String(v).trim().toLowerCase();
  return s === 'true' || s === 'false';
}
const truthy = (v) => v === true || String(v).trim().toLowerCase() === 'true';

function isNumericColumn(rows, colId) {
  let has = false;
  for (const r of rows) {
    const v = r.cells[colId];
    if (v == null || v === '' || typeof v === 'boolean') continue;
    has = true;
    const clean = String(v).replace(/[%,]/g, '').trim();
    if (isNaN(Number(clean))) return false;
  }
  return has;
}

let _canvas;
function measureText(text, weight) {
  if (!_canvas) _canvas = document.createElement('canvas');
  const ctx = _canvas.getContext('2d');
  ctx.font = `${weight || 400} 13px "Noto Sans Thai","Noto Sans",system-ui,sans-serif`;
  return ctx.measureText(String(text ?? '')).width;
}

/**
 * FxListBox — dense, row-oriented record table (Xojo DesktopListBox), upgraded to
 * the FxDesktop line-of-business behavior: sortable headers, single/multi selection,
 * keyboard traversal, crosshair active-row/column highlight, column resize +
 * double-click auto-fit (with 50%-cap → auto-wrap), inline cell editing
 * (text / choice / boolean) with Tab-to-next-cell, TSV copy/paste, validation
 * errors, conditional cell colors, percentage bars, implicit checkboxes, smart
 * numeric alignment, styled cell text, and loading/empty/error states.
 *
 * Modeled-with-note (Flutter-only in source): app-level semantic undo (here a
 * local edit history), DB lookup cell editor (here a choice editor), row drag
 * reorder, input masks.
 */
export function FxListBox({
  columns = [],
  rows = [],
  selectedIds = [],
  selectionMode = 'single',
  height = 260,
  headerHeight = 30,
  rowHeight = 30,
  showGridLines = true,
  sortedColumnId = null,
  sortAscending = true,
  onSortChanged,
  onColumnResized,
  onSelectionChange,
  onCellEdited,
  validationErrors,
  cellBackgroundColorBuilder,
  state = 'ready',
  errorText,
  emptyText = 'No records to display',
  style = {},
  ...rest
}) {
  const [sel, setSel] = React.useState(selectedIds);
  const [sort, setSort] = React.useState({ col: sortedColumnId, asc: sortAscending });
  const [widths, setWidths] = React.useState({});
  const [wrapOverride, setWrapOverride] = React.useState({});
  const [hoverRow, setHoverRow] = React.useState(-1);
  const [active, setActive] = React.useState({ row: 0, col: 0 });
  const [editing, setEditing] = React.useState(null); // {rowId, colId}
  const [editVal, setEditVal] = React.useState('');
  const [rowData, setRowData] = React.useState(rows);
  const rootRef = React.useRef(null);
  const resizing = React.useRef(null);

  React.useEffect(() => setSel(selectedIds), [selectedIds.join(',')]);
  React.useEffect(() => setRowData(rows), [rows]);

  const visibleCols = columns.filter((c) => c.visible !== false);
  const colWidth = (c) => widths[c.id] ?? c.width ?? 120;
  const colWrap = (c) => wrapOverride[c.id] ?? c.lineWrap ?? false;
  const anyWrap = visibleCols.some(colWrap);

  const sorted = React.useMemo(() => {
    if (!sort.col) return rowData;
    return [...rowData].sort((a, b) => {
      const av = a.cells[sort.col], bv = b.cells[sort.col];
      if (av === bv) return 0;
      const na = Number(String(av).replace(/[%,]/g, '')), nb = Number(String(bv).replace(/[%,]/g, ''));
      const cmp = (!isNaN(na) && !isNaN(nb)) ? na - nb : String(av).localeCompare(String(bv));
      return cmp * (sort.asc ? 1 : -1);
    });
  }, [rowData, sort]);

  const activeRowId = sel.length ? sel[sel.length - 1] : null;
  const activeRowIndex = activeRowId == null ? -1 : sorted.findIndex((r) => r.id === activeRowId);
  const activeColIndex = active.col;

  const commitSel = (ids) => { setSel(ids); onSelectionChange && onSelectionChange(ids); };
  const pickRow = (row, ri, e) => {
    if (row.enabled === false) return;
    setActive((a) => ({ ...a, row: ri }));
    if (selectionMode === 'multi' && (e.ctrlKey || e.metaKey)) {
      commitSel(sel.includes(row.id) ? sel.filter((x) => x !== row.id) : [...sel, row.id]);
    } else if (selectionMode === 'multi' && e.shiftKey && sel.length) {
      const last = sorted.findIndex((r) => r.id === sel[sel.length - 1]);
      const [lo, hi] = [Math.min(last, ri), Math.max(last, ri)];
      const range = sorted.slice(lo, hi + 1).filter((r) => r.enabled !== false).map((r) => r.id);
      commitSel(Array.from(new Set([...sel, ...range])));
    } else commitSel([row.id]);
  };

  const toggleSort = (c) => {
    if (c.sortable === false) return;
    const next = { col: c.id, asc: sort.col === c.id ? !sort.asc : true };
    setSort(next);
    onSortChanged && onSortChanged(next.col, next.asc);
  };

  const gridTemplate = visibleCols.map((c) => colWidth(c) + 'px').join(' ');

  /* ---- editing ---- */
  const startEdit = (row, col, ci) => {
    if (col.editable === false || row.enabled === false) return;
    if (col.type === 'boolean') return;
    setActive({ row: sorted.indexOf(row), col: ci });
    setEditing({ rowId: row.id, colId: col.id });
    setEditVal(String(row.cells[col.id] ?? ''));
  };
  const commitEdit = (moveNext) => {
    if (!editing) return;
    const { rowId, colId } = editing;
    const col = visibleCols.find((c) => c.id === colId);
    const value = col && col.type === 'number' ? (editVal === '' ? '' : Number(editVal)) : editVal;
    setRowData((d) => d.map((r) => r.id === rowId ? { ...r, cells: { ...r.cells, [colId]: value } } : r));
    onCellEdited && onCellEdited(rowId, colId, value);
    setEditing(null);
    if (moveNext) {
      const row = sorted.find((r) => r.id === rowId);
      const ci = visibleCols.findIndex((c) => c.id === colId);
      for (let k = ci + 1; k < visibleCols.length; k++) {
        const nc = visibleCols[k];
        if (nc.editable !== false && nc.type !== 'boolean') { startEdit(row, nc, k); return; }
      }
    }
  };
  const setCellBool = (row, col, val) => {
    setRowData((d) => d.map((r) => r.id === row.id ? { ...r, cells: { ...r.cells, [col.id]: val } } : r));
    onCellEdited && onCellEdited(row.id, col.id, val);
  };

  /* ---- resize + auto-fit ---- */
  const onResizeDown = (c, e) => {
    e.preventDefault(); e.stopPropagation();
    resizing.current = { id: c.id, startX: e.clientX, startW: colWidth(c), min: c.minWidth ?? 48 };
    const move = (ev) => {
      const r = resizing.current; if (!r) return;
      const w = Math.max(r.min, r.startW + (ev.clientX - r.startX));
      setWidths((prev) => ({ ...prev, [r.id]: w }));
    };
    const up = () => {
      const r = resizing.current;
      if (r && onColumnResized) onColumnResized(r.id, widths[r.id] ?? r.startW);
      resizing.current = null;
      window.removeEventListener('mousemove', move); window.removeEventListener('mouseup', up);
    };
    window.addEventListener('mousemove', move); window.addEventListener('mouseup', up);
  };
  const autoFit = (c) => {
    let max = measureText(c.caption, 600) + 16 + (c.sortable ? 20 : 0);
    for (const r of sorted) {
      const v = r.cells[c.id];
      if (typeof v === 'boolean' || isImplicitCheckbox(v)) { max = Math.max(max, 40); continue; }
      max = Math.max(max, measureText(v, 400) + 16);
    }
    const total = rootRef.current ? rootRef.current.clientWidth : 800;
    const cap = total * 0.5;
    let w = Math.min(Math.max(max + 4, c.minWidth ?? 48), 1000), wrap = false;
    if (w > cap) { w = Math.max(cap, c.minWidth ?? 48); wrap = true; }
    setWidths((prev) => ({ ...prev, [c.id]: w }));
    setWrapOverride((prev) => ({ ...prev, [c.id]: wrap }));
    onColumnResized && onColumnResized(c.id, w);
  };

  /* ---- clipboard ---- */
  const onKeyDown = (e) => {
    const mod = e.ctrlKey || e.metaKey;
    if (mod && e.key === 'c' && sel.length) {
      const lines = sorted.filter((r) => sel.includes(r.id))
        .map((r) => visibleCols.map((c) => r.cells[c.id] ?? '').join('\t'));
      navigator.clipboard && navigator.clipboard.writeText(lines.join('\n'));
      e.preventDefault(); return;
    }
    if (editing) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      let n = active.row + (e.key === 'ArrowDown' ? 1 : -1);
      n = Math.max(0, Math.min(sorted.length - 1, n));
      setActive((a) => ({ ...a, row: n }));
      const r = sorted[n]; if (r && r.enabled !== false) commitSel([r.id]);
    } else if (e.key === 'Enter' && activeRowIndex >= 0) {
      const row = sorted[active.row];
      const ci = visibleCols.findIndex((c) => c.editable !== false && c.type !== 'boolean');
      if (row && ci >= 0) startEdit(row, visibleCols[ci], ci);
    }
  };

  /* ---- cell background (crosshair) ---- */
  const cellBg = (row, ri, ci, selected, hovered) => {
    const custom = cellBackgroundColorBuilder && cellBackgroundColorBuilder(row.id, visibleCols[ci].id, row.cells[visibleCols[ci].id]);
    if (selected) return 'var(--fx-grid-selection-bg)';
    const base = custom || (hovered ? 'var(--md-sys-color-surface-container)' : ri % 2 ? 'var(--fx-grid-row-alt-bg)' : 'var(--md-sys-color-surface-container-lowest)');
    const isCross = (activeRowIndex !== -1 && ri === activeRowIndex) || (activeColIndex !== -1 && ci === activeColIndex);
    if (isCross && !hovered) return `color-mix(in srgb, var(--md-sys-color-primary) 8%, ${base})`;
    return base;
  };

  /* ---- state views ---- */
  if (state !== 'ready') {
    return (
      <div ref={rootRef} style={{ height, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--fx-grid-line)', borderRadius: 'var(--fx-radius-control)', background: 'var(--md-sys-color-surface-container-lowest)', fontFamily: 'var(--md-sys-typescale-font-plain)', ...style }} {...rest}>
        {state === 'loading' && <FxIcon name="progress_activity" size={28} color="var(--md-sys-color-primary)" style={{ animation: 'fxspin 0.9s linear infinite' }} />}
        {state === 'empty' && <span style={{ fontSize: 13, color: 'var(--md-sys-color-on-surface-variant)' }}>{emptyText}</span>}
        {state === 'error' && (
          <div style={{ textAlign: 'center', color: 'var(--md-sys-color-error)' }}>
            <FxIcon name="error" size={28} filled color="var(--md-sys-color-error)" />
            <div style={{ fontSize: 13, marginTop: 6 }}>{errorText || 'An error occurred loading data'}</div>
          </div>
        )}
        <style>{`@keyframes fxspin{to{transform:rotate(360deg)}}`}</style>
      </div>
    );
  }

  const rowH = anyWrap ? undefined : rowHeight;

  return (
    <div
      ref={rootRef} tabIndex={0} onKeyDown={onKeyDown}
      style={{ height, display: 'flex', flexDirection: 'column', border: '1px solid var(--fx-grid-line)', borderRadius: 'var(--fx-radius-control)', overflow: 'hidden', outline: 'none', background: 'var(--md-sys-color-surface-container-lowest)', fontFamily: 'var(--md-sys-typescale-font-plain)', fontSize: 'var(--md-sys-typescale-body-medium-size)', ...style }}
      onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--md-sys-color-primary)'; }}
      onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--fx-grid-line)'; }}
      {...rest}
    >
      {/* header */}
      <div style={{ display: 'grid', gridTemplateColumns: gridTemplate, background: 'var(--fx-grid-header-bg)', borderBottom: '1px solid var(--fx-grid-line)', flex: 'none' }}>
        {visibleCols.map((c, ci) => {
          const numeric = c.align === 'right' || (c.align == null && isNumericColumn(sorted, c.id));
          return (
            <div key={c.id} style={{ position: 'relative', height: headerHeight, display: 'flex', alignItems: 'center', justifyContent: numeric ? 'flex-end' : 'flex-start', gap: 4, padding: '0 10px', borderRight: showGridLines ? '1px solid var(--fx-grid-line)' : 'none', cursor: c.sortable === false ? 'default' : 'pointer', fontSize: 11, fontWeight: 600, letterSpacing: '.3px', textTransform: 'uppercase', color: 'var(--md-sys-color-on-surface-variant)', userSelect: 'none' }}
              onClick={() => toggleSort(c)}>
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.caption}</span>
              {sort.col === c.id && <FxIcon name={sort.asc ? 'keyboard_arrow_up' : 'keyboard_arrow_down'} size={14} />}
              <div onMouseDown={(e) => onResizeDown(c, e)} onDoubleClick={(e) => { e.stopPropagation(); autoFit(c); }}
                title="Drag to resize · double-click to auto-fit"
                style={{ position: 'absolute', top: 0, bottom: 0, right: -3, width: 8, cursor: 'col-resize', zIndex: 2 }} />
            </div>
          );
        })}
      </div>
      {/* body */}
      <div style={{ overflow: 'auto', flex: 1 }}>
        {sorted.map((row, ri) => {
          const selected = sel.includes(row.id);
          const dis = row.enabled === false;
          return (
            <div key={row.id} onMouseEnter={() => setHoverRow(ri)} onMouseLeave={() => setHoverRow(-1)}
              style={{ display: 'grid', gridTemplateColumns: gridTemplate, borderBottom: '1px solid var(--fx-grid-line)', minHeight: rowHeight }}>
              {visibleCols.map((c, ci) => {
                const v = row.cells[c.id];
                const isBool = c.type === 'boolean' || isImplicitCheckbox(v);
                const numeric = c.align === 'right' || (c.align == null && isNumericColumn(sorted, c.id));
                const wrap = colWrap(c);
                const isEditing = editing && editing.rowId === row.id && editing.colId === c.id;
                const err = validationErrors && validationErrors[row.id] && validationErrors[row.id][c.id];
                const pct = parsePercentage(v);
                const bg = cellBg(row, ri, ci, selected, ri === hoverRow);
                return (
                  <div key={c.id} title={err || undefined}
                    onClick={(e) => { setActive({ row: ri, col: ci }); if (isBool && c.editable !== false && !dis) setCellBool(row, c, !truthy(v)); else pickRow(row, ri, e); }}
                    onDoubleClick={() => !isBool && startEdit(row, c, ci)}
                    style={{
                      position: 'relative', height: rowH, minHeight: rowHeight,
                      display: 'flex', alignItems: wrap ? 'flex-start' : 'center',
                      justifyContent: isBool ? 'center' : numeric ? 'flex-end' : 'flex-start',
                      padding: isEditing ? 0 : '5px 10px', boxSizing: 'border-box',
                      borderRight: showGridLines ? '1px solid var(--fx-grid-line)' : 'none',
                      background: bg,
                      color: dis ? 'var(--fx-control-disabled-fg)' : selected ? 'var(--fx-grid-selection-fg)' : 'var(--md-sys-color-on-surface)',
                      cursor: dis ? 'default' : c.editable !== false ? 'cell' : 'pointer',
                      whiteSpace: wrap ? 'normal' : 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                      wordBreak: wrap ? 'break-word' : 'normal',
                      fontFamily: (numeric || c.mono) ? 'var(--fx-font-mono)' : 'inherit',
                      outline: err ? '1.5px solid var(--md-sys-color-error)' : 'none', outlineOffset: -1,
                    }}>
                    {isEditing ? (
                      c.type === 'choice' ? (
                        <select autoFocus value={editVal} onChange={(e) => { setEditVal(e.target.value); }} onBlur={() => commitEdit(false)}
                          onKeyDown={(e) => { if (e.key === 'Enter') commitEdit(false); if (e.key === 'Escape') setEditing(null); if (e.key === 'Tab') { e.preventDefault(); commitEdit(true); } }}
                          style={{ width: '100%', height: '100%', border: '2px solid var(--md-sys-color-primary)', font: 'inherit', fontSize: 13, padding: '0 6px', background: 'var(--fx-control-bg)', color: 'var(--md-sys-color-on-surface)' }}>
                          {(c.options || []).map((o) => <option key={o} value={o}>{o}</option>)}
                        </select>
                      ) : (
                        <input autoFocus value={editVal} onChange={(e) => setEditVal(e.target.value)} onBlur={() => commitEdit(false)}
                          onKeyDown={(e) => { if (e.key === 'Enter') commitEdit(false); if (e.key === 'Escape') setEditing(null); if (e.key === 'Tab') { e.preventDefault(); commitEdit(true); } }}
                          style={{ width: '100%', height: '100%', border: '2px solid var(--md-sys-color-primary)', outline: 'none', font: 'inherit', fontSize: 13, padding: '0 8px', background: 'var(--fx-control-bg)', color: 'var(--md-sys-color-on-surface)', boxSizing: 'border-box' }} />
                      )
                    ) : isBool ? (
                      <FxIcon name={truthy(v) ? 'check_box' : 'check_box_outline_blank'} size={17} color={truthy(v) ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-outline)'} />
                    ) : c.supportStyledText ? renderStyled(v) : (v ?? '')}
                    {err && <FxIcon name="error" size={13} color="var(--md-sys-color-error)" style={{ position: 'absolute', right: 2, top: 2 }} />}
                    {pct != null && <div style={{ position: 'absolute', left: 0, bottom: 0, height: 4, width: pct + '%', background: 'color-mix(in srgb, var(--md-sys-color-primary) 70%, transparent)' }} />}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}
