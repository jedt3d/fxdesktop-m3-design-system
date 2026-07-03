import React from 'react';
import { FxIcon } from '../core/FxIcon.jsx';

/**
 * FxCheckBox — checkbox comparable to Xojo DesktopCheckBox. Leading control,
 * dense, supports tristate (indeterminate) via value === null.
 */
export function FxCheckBox({
  label,
  value = false,
  tristate = false,
  enabled = true,
  onChange,
  style = {},
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const disabled = !enabled;
  const checked = value === true;
  const indeterminate = tristate && value === null;
  const on = checked || indeterminate;

  const next = () => {
    if (disabled || !onChange) return;
    if (tristate) onChange(value === false ? true : value === true ? null : false);
    else onChange(!checked);
  };

  return (
    <label
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={next}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        cursor: disabled ? 'default' : 'pointer',
        fontFamily: 'var(--md-sys-typescale-font-plain)',
        fontSize: 'var(--md-sys-typescale-body-medium-size)',
        color: disabled ? 'var(--fx-control-disabled-fg)' : 'var(--md-sys-color-on-surface)',
        userSelect: 'none',
        ...style,
      }}
      {...rest}
    >
      <span
        style={{
          width: 18,
          height: 18,
          boxSizing: 'border-box',
          borderRadius: 3,
          flex: '0 0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: `2px solid ${disabled ? 'var(--fx-control-disabled-fg)' : on ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-outline)'}`,
          background: on ? (disabled ? 'var(--fx-control-disabled-fg)' : 'var(--md-sys-color-primary)') : (hover && !disabled ? 'var(--fx-state-hover)' : 'transparent'),
          transition: 'background var(--fx-transition-control)',
        }}
      >
        {checked && <FxIcon name="check" size={16} color="var(--md-sys-color-on-primary)" weight={600} />}
        {indeterminate && <span style={{ width: 10, height: 2, background: 'var(--md-sys-color-on-primary)', borderRadius: 1 }} />}
      </span>
      {label}
    </label>
  );
}
