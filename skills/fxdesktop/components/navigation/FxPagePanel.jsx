import React from 'react';

/**
 * FxPagePanel — headless indexed page container comparable to Xojo
 * DesktopPagePanel. Only the child at selectedIndex is shown; hidden children
 * stay mounted so their local state is preserved.
 */
export function FxPagePanel({ children, selectedIndex = 0, style = {}, ...rest }) {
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
