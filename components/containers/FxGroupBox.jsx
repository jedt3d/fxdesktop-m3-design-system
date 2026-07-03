import React from 'react';

/**
 * FxGroupBox — framed desktop group container comparable to Xojo DesktopGroupBox.
 * Titled border box grouping related controls.
 */
export function FxGroupBox({ title, children, style = {}, contentStyle = {}, ...rest }) {
  return (
    <fieldset
      style={{
        border: '1px solid var(--md-sys-color-outline-variant)',
        borderRadius: 'var(--fx-radius-card)',
        margin: 0,
        padding: '12px 14px 14px',
        minInlineSize: 'auto',
        background: 'var(--md-sys-color-surface)',
        fontFamily: 'var(--md-sys-typescale-font-plain)',
        ...style,
      }}
      {...rest}
    >
      {title && (
        <legend style={{
          padding: '0 6px', marginLeft: -2,
          fontSize: 'var(--md-sys-typescale-title-small-size)',
          fontWeight: 'var(--fx-weight-semibold)',
          color: 'var(--md-sys-color-on-surface)',
        }}>{title}</legend>
      )}
      <div style={{ ...contentStyle }}>{children}</div>
    </fieldset>
  );
}
