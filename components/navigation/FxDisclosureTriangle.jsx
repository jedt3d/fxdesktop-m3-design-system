import React from 'react';
import { FxIcon } from '../core/FxIcon.jsx';

/**
 * FxDisclosureTriangle — collapsible section comparable to Xojo's disclosure UI.
 * Controlled by `expanded`; the header toggles via onChange.
 */
export function FxDisclosureTriangle({ title, expanded = false, enabled = true, onChange, children, style = {}, ...rest }) {
  const disabled = !enabled;
  return (
    <div style={{ fontFamily: 'var(--md-sys-typescale-font-plain)', ...style }} {...rest}>
      <div
        onClick={() => { if (!disabled && onChange) onChange(!expanded); }}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: 2, padding: '2px 4px 2px 0',
          cursor: disabled ? 'default' : 'pointer', borderRadius: 4,
          color: disabled ? 'var(--fx-control-disabled-fg)' : 'var(--md-sys-color-on-surface)',
          fontSize: 'var(--md-sys-typescale-body-medium-size)', userSelect: 'none',
        }}
      >
        <FxIcon name={expanded ? 'arrow_drop_down' : 'arrow_right'} size={18} color="var(--md-sys-color-on-surface-variant)" />
        <span>{title}</span>
      </div>
      {expanded && (
        <div style={{ paddingLeft: 20, paddingTop: 4 }}>{children}</div>
      )}
    </div>
  );
}
