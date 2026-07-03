import React from 'react';

/**
 * FxLabel — static text label comparable to Xojo DesktopLabel.
 * Supports alignment, disabled dimming, single-line ellipsis and wrapping.
 */
export function FxLabel({
  text,
  alignment = 'left',
  enabled = true,
  multiline = true,
  style = {},
  ...rest
}) {
  return (
    <span
      style={{
        display: 'block',
        fontFamily: 'var(--md-sys-typescale-font-plain)',
        fontSize: 'var(--md-sys-typescale-body-medium-size)',
        lineHeight: 'var(--md-sys-typescale-body-medium-line-height)',
        color: enabled ? 'var(--md-sys-color-on-surface)' : 'var(--fx-control-disabled-fg)',
        textAlign: alignment,
        whiteSpace: multiline ? 'normal' : 'nowrap',
        overflow: multiline ? 'visible' : 'hidden',
        textOverflow: multiline ? 'clip' : 'ellipsis',
        ...style,
      }}
      {...rest}
    >
      {text}
    </span>
  );
}
