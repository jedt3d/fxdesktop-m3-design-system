import React from 'react';

/**
 * FxGridLayout — CSS-grid-like layout manager comparable to the FxDesktop
 * DesktopFlexLayoutManager grid contract. Serializable to Xojo generation
 * metadata; here it is a thin CSS Grid wrapper.
 */
export function FxGridLayout({
  columns = 2,
  rows,
  gap = 8,
  columnGap,
  rowGap,
  padding = 0,
  areas,
  style = {},
  children,
  ...rest
}) {
  const templateCols = typeof columns === 'number' ? `repeat(${columns}, 1fr)` : columns;
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: templateCols,
      gridTemplateRows: rows,
      gridTemplateAreas: areas,
      gap, columnGap, rowGap, padding, ...style,
    }} {...rest}>
      {children}
    </div>
  );
}

/** FxGridItem — a grid child pinned to a column/row span or named area. */
export function FxGridItem({ column, row, area, style = {}, children, ...rest }) {
  return (
    <div style={{ gridColumn: column, gridRow: row, gridArea: area, minWidth: 0, ...style }} {...rest}>
      {children}
    </div>
  );
}
