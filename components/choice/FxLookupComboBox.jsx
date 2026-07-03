import React from 'react';
import { FxIcon } from '../core/FxIcon.jsx';

/**
 * FxLookupComboBox — hosted multi-column database lookup, comparable to Xojo's
 * DesktopComboBox lookup cell editor in FxDesktop. Shows a compact field; the
 * dropdown is a mini record table you pick a row from. The chosen row's
 * displayColumn fills the field; onSelect returns the whole row.
 */
export function FxLookupComboBox({
  label,
  value = '',
  columns = [],
  rows = [],
  displayColumn,
  enabled = true,
  helpText,
  reserveSupportingTextSpace = false,
  onSelect,
  style = {},
  ...rest
}) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState('');
  const [focused, setFocused] = React.useState(false);
  const ref = React.useRef(null);
  const disabled = !enabled;
  const disp = displayColumn || (columns[0] && columns[0].id);

  React.useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) { setOpen(false); setQuery(''); } };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  const q = query.toLowerCase();
  const filtered = q ? rows.filter((r) => columns.some((c) => String(r.cells[c.id]).toLowerCase().includes(q))) : rows;
  const gridCols = columns.map((c) => (c.width ? c.width + 'px' : 'minmax(80px,1fr)')).join(' ');
  const support = helpText || (reserveSupportingTextSpace ? '\u00A0' : null);
  const floated = focused || open || (value && String(value).length > 0);
  const borderColor = disabled ? 'var(--md-sys-color-outline-variant)' : (focused || open) ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-outline)';

  return (
    <div ref={ref} style={{ position: 'relative', fontFamily: 'var(--md-sys-typescale-font-plain)', ...style }}>
      <div
        onClick={() => { if (!disabled) { setOpen(true); setFocused(true); } }}
        style={{
          position: 'relative', display: 'flex', alignItems: 'center', gap: 6,
          height: 'var(--fx-control-h)', padding: '0 8px 0 10px',
          background: disabled ? 'var(--fx-control-disabled-bg)' : 'var(--fx-control-bg)',
          border: `1px solid ${borderColor}`,
          boxShadow: (focused || open) ? 'inset 0 0 0 1px var(--md-sys-color-primary)' : 'none',
          borderRadius: 'var(--fx-radius-control)', cursor: disabled ? 'default' : 'pointer',
        }}
      >
        <label style={{
          position: 'absolute', left: 10, top: floated ? -7 : '50%', transform: floated ? 'none' : 'translateY(-50%)',
          fontSize: floated ? 11 : 'var(--md-sys-typescale-body-medium-size)', lineHeight: 1,
          padding: floated ? '0 4px' : 0, background: floated ? 'var(--fx-control-bg)' : 'transparent',
          color: (focused || open) ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-on-surface-variant)',
          pointerEvents: 'none', transition: 'all var(--fx-transition-control)', whiteSpace: 'nowrap',
        }}>{label}</label>
        <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', color: disabled ? 'var(--fx-control-disabled-fg)' : 'var(--md-sys-color-on-surface)', fontSize: 'var(--md-sys-typescale-body-medium-size)' }}>{value}</span>
        <FxIcon name="manage_search" size={18} color="var(--md-sys-color-on-surface-variant)" />
      </div>
      {open && (
        <div style={{
          position: 'absolute', zIndex: 40, top: 'calc(var(--fx-control-h) + 4px)', left: 0, minWidth: '100%',
          background: 'var(--md-sys-color-surface-container-lowest)', border: 'var(--fx-border)',
          borderRadius: 'var(--fx-radius-menu)', boxShadow: 'var(--fx-shadow-popover)', overflow: 'hidden',
        }}>
          <div style={{ padding: 6, borderBottom: 'var(--fx-border)' }}>
            <input autoFocus value={query} placeholder="Search…" onChange={(e) => setQuery(e.target.value)}
              style={{ width: '100%', boxSizing: 'border-box', height: 26, border: 'var(--fx-border)', borderRadius: 4, padding: '0 8px', outline: 'none', font: 'inherit', fontSize: 12.5, background: 'var(--fx-control-bg)', color: 'var(--md-sys-color-on-surface)' }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: gridCols, background: 'var(--fx-grid-header-bg)', borderBottom: '1px solid var(--fx-grid-line)' }}>
            {columns.map((c) => (
              <div key={c.id} style={{ padding: '4px 10px', fontSize: 10.5, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.3px', color: 'var(--md-sys-color-on-surface-variant)', borderRight: '1px solid var(--fx-grid-line)' }}>{c.caption}</div>
            ))}
          </div>
          <div style={{ maxHeight: 200, overflowY: 'auto' }}>
            {filtered.map((r, ri) => (
              <div key={r.id} onClick={() => { onSelect && onSelect(r); setOpen(false); setQuery(''); }}
                style={{ display: 'grid', gridTemplateColumns: gridCols, cursor: 'pointer', background: ri % 2 ? 'var(--fx-grid-row-alt-bg)' : 'transparent', borderBottom: '1px solid var(--fx-grid-line)' }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'var(--fx-state-hover)'}
                onMouseLeave={(e) => e.currentTarget.style.background = ri % 2 ? 'var(--fx-grid-row-alt-bg)' : 'transparent'}>
                {columns.map((c) => (
                  <div key={c.id} style={{ padding: '5px 10px', fontSize: 12.5, borderRight: '1px solid var(--fx-grid-line)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontFamily: c.mono ? 'var(--fx-font-mono)' : 'inherit', color: 'var(--md-sys-color-on-surface)', fontWeight: c.id === disp ? 500 : 400 }}>{r.cells[c.id]}</div>
                ))}
              </div>
            ))}
            {filtered.length === 0 && <div style={{ padding: '8px 10px', fontSize: 12.5, color: 'var(--md-sys-color-on-surface-variant)' }}>No matches</div>}
          </div>
        </div>
      )}
      {support && (
        <div style={{ padding: '3px 10px 0', minHeight: 15 }}>
          <span style={{ fontSize: 11, lineHeight: '15px', color: 'var(--md-sys-color-on-surface-variant)' }}>{support}</span>
        </div>
      )}
    </div>
  );
}
