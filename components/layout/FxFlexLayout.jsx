import React from 'react';

/**
 * FxFlexLayout — CSS-flexbox-like layout manager comparable to Xojo
 * DesktopFlexLayoutManager / WebFlexLayoutManager. Serializable in Flutter as a
 * layout spec; here it is a thin fl/gap/align wrapper. Wrap children in
 * FxFlexItem to control grow/basis.
 */
export function FxFlexLayout({
  direction = 'row',
  gap = 8,
  padding = 0,
  align = 'stretch',
  justify = 'flex-start',
  wrap = false,
  style = {},
  children,
  ...rest
}) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: direction === 'column' ? 'column' : 'row',
      gap, padding, alignItems: align, justifyContent: justify,
      flexWrap: wrap ? 'wrap' : 'nowrap', ...style,
    }} {...rest}>
      {children}
    </div>
  );
}

/** FxFlexItem — a flex child with optional grow / shrink / basis. */
export function FxFlexItem({ grow = 0, shrink = 1, basis = 'auto', style = {}, children, ...rest }) {
  return (
    <div style={{ flexGrow: grow, flexShrink: shrink, flexBasis: basis, minWidth: 0, ...style }} {...rest}>
      {children}
    </div>
  );
}
