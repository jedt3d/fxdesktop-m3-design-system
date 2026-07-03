import React from 'react';

/**
 * FxIcon — thin wrapper over Material Symbols (Outlined), the closest web match
 * to Flutter's Material Icons used throughout FxDesktop. Consumers must load the
 * Material Symbols stylesheet once (see prompt). Not part of the Flutter
 * registry — an intentional DS addition for the glyph set.
 */
export function FxIcon({
  name,
  size = 18,
  color = 'currentColor',
  filled = false,
  weight = 400,
  grade = 0,
  style = {},
  className = '',
  ...rest
}) {
  return (
    <span
      className={'material-symbols-outlined ' + className}
      aria-hidden="true"
      style={{
        fontSize: size,
        width: size,
        height: size,
        lineHeight: 1,
        color,
        userSelect: 'none',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        fontVariationSettings: `'FILL' ${filled ? 1 : 0}, 'wght' ${weight}, 'GRAD' ${grade}, 'opsz' ${size}`,
        ...style,
      }}
      {...rest}
    >
      {name}
    </span>
  );
}
