import React from 'react';
import { FxIcon } from '../core/FxIcon.jsx';

/**
 * FxSegmentedButton — single-select mode selector comparable to Xojo
 * DesktopSegmentedButton. Connected dense segments. options: [{value,label,icon,enabled}].
 */
export function FxSegmentedButton({ options = [], value, enabled = true, onChange, style = {}, ...rest }) {
  const disabled = !enabled;
  return (
    <div role="group" style={{
      display: 'inline-flex', width: 'fit-content', height: 'var(--fx-control-h)',
      border: '1px solid var(--md-sys-color-outline)', borderRadius: 'var(--fx-radius-control)',
      overflow: 'hidden', fontFamily: 'var(--md-sys-typescale-font-plain)', ...style,
    }} {...rest}>
      {options.map((o, i) => {
        const sel = o.value === value;
        const segDisabled = disabled || o.enabled === false;
        return (
          <button key={String(o.value)} type="button" disabled={segDisabled}
            onClick={() => onChange && onChange(o.value)}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              padding: '0 12px', border: 'none',
              borderLeft: i === 0 ? 'none' : '1px solid var(--md-sys-color-outline)',
              background: sel ? 'var(--md-sys-color-secondary-container)' : 'var(--fx-control-bg)',
              color: segDisabled ? 'var(--fx-control-disabled-fg)' : sel ? 'var(--md-sys-color-on-secondary-container)' : 'var(--md-sys-color-on-surface)',
              font: 'inherit', fontSize: 'var(--md-sys-typescale-label-large-size)', fontWeight: sel ? 600 : 500,
              cursor: segDisabled ? 'default' : 'pointer', whiteSpace: 'nowrap',
              transition: 'background var(--fx-transition-control)',
            }}
            onMouseEnter={(e) => { if (!sel && !segDisabled) e.currentTarget.style.background = 'var(--fx-state-hover)'; }}
            onMouseLeave={(e) => { if (!sel) e.currentTarget.style.background = 'var(--fx-control-bg)'; }}
          >
            {sel && <FxIcon name="check" size={16} />}
            {o.icon && !sel && <FxIcon name={o.icon} size={16} />}
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
