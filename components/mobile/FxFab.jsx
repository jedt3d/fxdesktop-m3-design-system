import React from 'react';
import { FxIcon } from '../core/FxIcon.jsx';

/**
 * FxFab — Material 3 floating action button (MOBILE). On desktop use FxButton
 * (primary) instead; a FAB is a touch/mobile pattern.
 */
export function FxFab({ icon = 'add', label, size = 'regular', color = 'primary', onClick, style = {}, ...rest }) {
  const [h, setH] = React.useState(false);
  const dims = { small: 40, regular: 56, large: 96 }[size] || 56;
  const bg = color === 'secondary' ? 'var(--md-sys-color-secondary-container)' : color === 'tertiary' ? 'var(--md-sys-color-tertiary-container)' : 'var(--md-sys-color-primary-container)';
  const fg = color === 'secondary' ? 'var(--md-sys-color-on-secondary-container)' : color === 'tertiary' ? 'var(--md-sys-color-on-tertiary-container)' : 'var(--md-sys-color-on-primary-container)';
  const extended = !!label;
  return (
    <button type="button" onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 12,
        height: dims, width: extended ? 'auto' : dims, minWidth: dims, padding: extended ? '0 20px' : 0,
        borderRadius: size === 'large' ? 28 : 16, border: 'none', background: bg, color: fg, cursor: 'pointer',
        boxShadow: h ? 'var(--md-sys-elevation-4)' : 'var(--md-sys-elevation-3)',
        fontFamily: 'var(--md-sys-typescale-font-plain)', fontSize: 14, fontWeight: 600,
        transition: 'box-shadow var(--fx-transition-control)', ...style,
      }} {...rest}>
      <FxIcon name={icon} size={size === 'large' ? 36 : 24} color={fg} />
      {extended && <span>{label}</span>}
    </button>
  );
}
