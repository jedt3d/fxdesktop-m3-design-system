import React from 'react';
import { FxIcon } from '../core/FxIcon.jsx';

const HEIGHTS = { compact: 'var(--fx-control-h-compact)', regular: 'var(--fx-control-h-regular)', large: 'var(--fx-control-h-large)' };

/**
 * FxButton — desktop button comparable to Xojo DesktopButton.
 * prominence: primary (filled) | normal (outlined) | quiet (text).
 */
export function FxButton({
  label,
  icon,
  prominence = 'normal',
  size = 'regular',
  disabled = false,
  onClick,
  type = 'button',
  style = {},
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [active, setActive] = React.useState(false);

  const base = {
    height: HEIGHTS[size] || HEIGHTS.regular,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    padding: '0 var(--fx-pad-control-x)',
    borderRadius: 'var(--fx-radius-control)',
    font: 'var(--md-sys-typescale-font-plain)',
    fontFamily: 'var(--md-sys-typescale-font-plain)',
    fontSize: 'var(--md-sys-typescale-label-large-size)',
    fontWeight: 'var(--fx-weight-medium)',
    letterSpacing: 'var(--md-sys-typescale-label-large-tracking)',
    lineHeight: 1,
    cursor: disabled ? 'default' : 'pointer',
    userSelect: 'none',
    transition: 'background var(--fx-transition-control), border-color var(--fx-transition-control), box-shadow var(--fx-transition-control)',
    outline: 'none',
    whiteSpace: 'nowrap',
    border: '1px solid transparent',
    transform: active && !disabled ? 'translateY(0.5px)' : 'none',
  };

  let variant;
  if (prominence === 'primary') {
    variant = {
      background: disabled ? 'var(--fx-control-disabled-bg)' : (active ? 'color-mix(in srgb, var(--md-sys-color-primary) 86%, black)' : hover ? 'color-mix(in srgb, var(--md-sys-color-primary) 92%, black)' : 'var(--md-sys-color-primary)'),
      color: disabled ? 'var(--fx-control-disabled-fg)' : 'var(--md-sys-color-on-primary)',
      boxShadow: disabled ? 'none' : 'var(--md-sys-elevation-1)',
    };
  } else if (prominence === 'quiet') {
    variant = {
      background: disabled ? 'transparent' : (active ? 'var(--fx-state-pressed)' : hover ? 'var(--fx-state-hover)' : 'transparent'),
      color: disabled ? 'var(--fx-control-disabled-fg)' : 'var(--md-sys-color-primary)',
    };
  } else {
    variant = {
      background: disabled ? 'transparent' : (active ? 'var(--fx-state-pressed)' : hover ? 'var(--fx-state-hover)' : 'var(--fx-control-bg)'),
      color: disabled ? 'var(--fx-control-disabled-fg)' : 'var(--md-sys-color-on-surface)',
      borderColor: disabled ? 'var(--md-sys-color-outline-variant)' : 'var(--md-sys-color-outline)',
    };
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={disabled ? undefined : onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setActive(false); }}
      onMouseDown={() => setActive(true)}
      onMouseUp={() => setActive(false)}
      onFocus={(e) => { if (!disabled) e.currentTarget.style.boxShadow = '0 0 0 var(--fx-focus-ring-width) var(--fx-focus-ring)'; }}
      onBlur={(e) => { e.currentTarget.style.boxShadow = prominence === 'primary' && !disabled ? 'var(--md-sys-elevation-1)' : 'none'; }}
      style={{ ...base, ...variant, ...style }}
      {...rest}
    >
      {icon && <FxIcon name={icon} size={18} />}
      {label}
    </button>
  );
}
