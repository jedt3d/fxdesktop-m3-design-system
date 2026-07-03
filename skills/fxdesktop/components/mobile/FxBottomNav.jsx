import React from 'react';
import { FxIcon } from '../core/FxIcon.jsx';

/**
 * FxBottomNav — Material 3 bottom navigation bar (MOBILE). 3–5 destinations with
 * a pill active-indicator. On desktop use the ribbon or a navigation rail instead.
 */
export function FxBottomNav({ items = [], value, onChange, style = {}, ...rest }) {
  return (
    <div style={{
      display: 'flex', height: 80, background: 'var(--md-sys-color-surface-container)',
      borderTop: '1px solid var(--md-sys-color-outline-variant)', fontFamily: 'var(--md-sys-typescale-font-plain)', ...style,
    }} {...rest}>
      {items.map((it) => {
        const sel = it.value === value;
        return (
          <button key={it.value} type="button" onClick={() => onChange && onChange(it.value)}
            style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4, border: 'none', background: 'transparent', cursor: 'pointer', color: sel ? 'var(--md-sys-color-on-surface)' : 'var(--md-sys-color-on-surface-variant)' }}>
            <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 64, height: 32, borderRadius: 16, background: sel ? 'var(--md-sys-color-secondary-container)' : 'transparent', transition: 'background var(--fx-transition-control)' }}>
              <FxIcon name={it.icon} size={24} filled={sel} color={sel ? 'var(--md-sys-color-on-secondary-container)' : 'var(--md-sys-color-on-surface-variant)'} />
            </span>
            <span style={{ fontSize: 12, fontWeight: sel ? 600 : 500 }}>{it.label}</span>
          </button>
        );
      })}
    </div>
  );
}
