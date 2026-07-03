import React from 'react';

/**
 * FxSeparator — horizontal or vertical rule comparable to Xojo DesktopSeparator.
 * Defaults to the FxDesktop gridline color.
 */
export function FxSeparator({ orientation = 'horizontal', thickness = 1, color, style = {}, ...rest }) {
  const c = color || 'var(--fx-grid-line)';
  const horizontal = orientation === 'horizontal';
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      style={{
        background: c,
        width: horizontal ? '100%' : thickness,
        height: horizontal ? thickness : '100%',
        minHeight: horizontal ? thickness : 16,
        flex: 'none',
        ...style,
      }}
      {...rest}
    />
  );
}
