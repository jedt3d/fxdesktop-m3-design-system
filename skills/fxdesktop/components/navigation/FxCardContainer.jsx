import React from 'react';

/**
 * FxCardContainer — generator-friendly indexed card stack. Visually headless;
 * pair with an external control (e.g. FxSegmentedButton) to select the active
 * card. Hidden cards stay mounted to preserve local state.
 */
export function FxCardContainer({ children, selectedIndex = 0, style = {}, ...rest }) {
  const kids = React.Children.toArray(children);
  return (
    <div style={{ position: 'relative', ...style }} {...rest}>
      {kids.map((child, i) => (
        <div key={i} style={{ display: i === selectedIndex ? 'block' : 'none' }} aria-hidden={i !== selectedIndex}>
          {child}
        </div>
      ))}
    </div>
  );
}
