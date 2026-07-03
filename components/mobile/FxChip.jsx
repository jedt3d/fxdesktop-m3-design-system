import React from 'react';
import { FxIcon } from '../core/FxIcon.jsx';

/**
 * FxChip — Material 3 chip: assist / filter (selectable) / input (removable).
 * Works on both platforms; renders at touch size in comfortable density.
 */
export function FxChip({ label, icon, selected = false, kind = 'assist', enabled = true, onClick, onRemove, style = {}, ...rest }) {
  const [h, setH] = React.useState(false);
  const on = kind === 'filter' && selected;
  return (
    <button type="button" disabled={!enabled} onClick={onClick}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 6, height: 32, padding: '0 12px', borderRadius: 8,
        border: on ? 'none' : `1px solid ${enabled ? 'var(--md-sys-color-outline)' : 'var(--md-sys-color-outline-variant)'}`,
        background: on ? 'var(--md-sys-color-secondary-container)' : (h && enabled ? 'var(--fx-state-hover)' : 'transparent'),
        color: !enabled ? 'var(--fx-control-disabled-fg)' : on ? 'var(--md-sys-color-on-secondary-container)' : 'var(--md-sys-color-on-surface)',
        cursor: enabled ? 'pointer' : 'default', font: 'inherit', fontFamily: 'var(--md-sys-typescale-font-plain)', fontSize: 13, fontWeight: 500,
        transition: 'background var(--fx-transition-control)', ...style,
      }} {...rest}>
      {on && <FxIcon name="check" size={16} />}
      {icon && !on && <FxIcon name={icon} size={16} />}
      {label}
      {onRemove && <FxIcon name="close" size={16} color="currentColor" onClick={(e) => { e.stopPropagation(); onRemove(); }} style={{ cursor: 'pointer', marginLeft: 2 }} />}
    </button>
  );
}
