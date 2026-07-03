import React from 'react';

/**
 * FxRadioButton — single radio option comparable to Xojo DesktopRadioButton.
 * Controlled by `selected`; reports its `value` through onChange.
 */
export function FxRadioButton({ label, value, selected = false, enabled = true, onChange, style = {}, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const disabled = !enabled;
  return (
    <label
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={() => { if (!disabled && onChange) onChange(value); }}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 8,
        cursor: disabled ? 'default' : 'pointer',
        fontFamily: 'var(--md-sys-typescale-font-plain)',
        fontSize: 'var(--md-sys-typescale-body-medium-size)',
        color: disabled ? 'var(--fx-control-disabled-fg)' : 'var(--md-sys-color-on-surface)',
        userSelect: 'none', ...style,
      }}
      {...rest}
    >
      <span style={{
        width: 18, height: 18, borderRadius: '50%', flex: '0 0 auto',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        border: `2px solid ${disabled ? 'var(--fx-control-disabled-fg)' : selected ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-outline)'}`,
        background: hover && !disabled ? 'var(--fx-state-hover)' : 'transparent',
        transition: 'border-color var(--fx-transition-control)',
      }}>
        {selected && <span style={{ width: 9, height: 9, borderRadius: '50%', background: disabled ? 'var(--fx-control-disabled-fg)' : 'var(--md-sys-color-primary)' }} />}
      </span>
      {label}
    </label>
  );
}
