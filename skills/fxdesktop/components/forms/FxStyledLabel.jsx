import React from 'react';

/**
 * FxStyledLabel — a label built from mixed text spans, comparable to Xojo's
 * styled label / help-text pattern. Pass `spans` as an array of
 * { text, bold, italic, color, mono, href } segments.
 */
export function FxStyledLabel({ spans = [], style = {}, ...rest }) {
  return (
    <span
      style={{
        display: 'block',
        fontFamily: 'var(--md-sys-typescale-font-plain)',
        fontSize: 'var(--md-sys-typescale-body-medium-size)',
        lineHeight: 'var(--md-sys-typescale-body-medium-line-height)',
        color: 'var(--md-sys-color-on-surface-variant)',
        ...style,
      }}
      {...rest}
    >
      {spans.map((s, i) => {
        const segStyle = {
          fontWeight: s.bold ? 'var(--fx-weight-semibold)' : 'inherit',
          fontStyle: s.italic ? 'italic' : 'normal',
          color: s.color || 'inherit',
          fontFamily: s.mono ? 'var(--fx-font-mono)' : 'inherit',
        };
        if (s.href) {
          return (
            <a key={i} href={s.href} style={{ ...segStyle, color: s.color || 'var(--md-sys-color-primary)', textDecoration: 'none' }}>
              {s.text}
            </a>
          );
        }
        return <span key={i} style={segStyle}>{s.text}</span>;
      })}
    </span>
  );
}
