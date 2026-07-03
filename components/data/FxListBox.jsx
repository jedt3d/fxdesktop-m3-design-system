import React from 'react';
import { FxIcon } from '../core/FxIcon.jsx';

/**
 * FxListBox — dense, row-oriented record table comparable to Xojo DesktopListBox.
 * columns: [{id, caption, width, align}]. rows: [{id, cells:{colId:val}, enabled}].
 * Row selection (single/multi), sortable headers, alternating rows, keyboard
 * arrow traversal, boolean cells rendered as checkmarks.
 */
export function FxListBox({
  columns = [],
  rows = [],
  selectedIds = [],
  selectionMode = 'single',
  height = 220,
  onSelectionChange,
  style = {},
  ...rest
}) {
  const [sel, setSel] = React.useState(selectedIds);
  const [sort, setSort] = React.useState({ col: null, asc: true });
  const [active, setActive] = React.useState(0);
  React.useEffect(() => setSel(selectedIds), [selectedIds.join(',')]);

  const sorted = React.useMemo(() => {
    if (!sort.col) return rows;
    const c = sort.col;
    return [...rows].sort((a, b) => {
      const av = a.cells[c], bv = b.cells[c];
      if (av === bv) return 0;
      return (av > bv ? 1 : -1) * (sort.asc ? 1 : -1);
    });
  }, [rows, sort]);

  const commit = (ids) => { setSel(ids); onSelectionChange && onSelectionChange(ids); };
  const pick = (row, e) => {
    if (row.enabled === false) return;
    if (selectionMode === 'multi' && (e.ctrlKey || e.metaKey)) {
      commit(sel.includes(row.id) ? sel.filter((x) => x !== row.id) : [...sel, row.id]);
    } else commit([row.id]);
  };
  const toggleSort = (id) => setSort((s) => ({ col: id, asc: s.col === id ? !s.asc : true }));

  const gridCols = columns.map((c) => (c.width ? c.width + 'px' : 'minmax(80px,1fr)')).join(' ');

  const onKey = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      let n = active + (e.key === 'ArrowDown' ? 1 : -1);
      n = Math.max(0, Math.min(sorted.length - 1, n));
      setActive(n);
      const r = sorted[n];
      if (r && r.enabled !== false) commit([r.id]);
    }
  };

  return (
    <div
      tabIndex={0} onKeyDown={onKey}
      style={{
        height, display: 'flex', flexDirection: 'column',
        border: '1px solid var(--fx-grid-line)', borderRadius: 'var(--fx-radius-control)',
        overflow: 'hidden', fontFamily: 'var(--md-sys-typescale-font-plain)',
        fontSize: 'var(--md-sys-typescale-body-medium-size)', outline: 'none',
        background: 'var(--md-sys-color-surface-container-lowest)', ...style,
      }}
      {...rest}
    >
      <div style={{ display: 'grid', gridTemplateColumns: gridCols, background: 'var(--fx-grid-header-bg)', borderBottom: '1px solid var(--fx-grid-line)', flex: 'none' }}>
        {columns.map((c) => (
          <div key={c.id} onClick={() => toggleSort(c.id)}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: c.align === 'right' ? 'flex-end' : 'space-between', gap: 4,
              padding: '0 10px', height: 'var(--fx-header-h)', cursor: 'pointer',
              fontSize: 11, fontWeight: 600, letterSpacing: '.3px', textTransform: 'uppercase',
              color: 'var(--md-sys-color-on-surface-variant)', borderRight: '1px solid var(--fx-grid-line)', userSelect: 'none',
            }}>
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.caption}</span>
            {sort.col === c.id && <FxIcon name={sort.asc ? 'arrow_upward' : 'arrow_downward'} size={13} />}
          </div>
        ))}
      </div>
      <div style={{ overflowY: 'auto', flex: 1 }}>
        {sorted.map((row, ri) => {
          const selected = sel.includes(row.id);
          const dis = row.enabled === false;
          return (
            <div key={row.id} onClick={(e) => pick(row, e)} onMouseEnter={() => setActive(ri)}
              style={{
                display: 'grid', gridTemplateColumns: gridCols,
                background: selected ? 'var(--fx-grid-selection-bg)' : ri % 2 ? 'var(--fx-grid-row-alt-bg)' : 'transparent',
                color: dis ? 'var(--fx-control-disabled-fg)' : selected ? 'var(--fx-grid-selection-fg)' : 'var(--md-sys-color-on-surface)',
                cursor: dis ? 'default' : 'pointer', borderBottom: '1px solid var(--fx-grid-line)',
                outline: active === ri ? '1px solid var(--md-sys-color-primary)' : 'none', outlineOffset: -1,
              }}>
              {columns.map((c) => {
                const v = row.cells[c.id];
                const isBool = typeof v === 'boolean';
                return (
                  <div key={c.id} style={{
                    display: 'flex', alignItems: 'center', justifyContent: isBool ? 'center' : c.align === 'right' ? 'flex-end' : 'flex-start',
                    padding: '0 10px', height: 'var(--fx-row-h)', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis',
                    borderRight: '1px solid var(--fx-grid-line)',
                    fontFamily: (typeof v === 'number' || c.mono) ? 'var(--fx-font-mono)' : 'inherit',
                  }}>
                    {isBool ? (v ? <FxIcon name="check" size={16} color="var(--md-sys-color-primary)" /> : '') : v}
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
