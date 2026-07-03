import * as React from 'react';

/**
 * CSS-grid-like layout manager comparable to the FxDesktop grid contract. Wrap children in FxGridItem to span cells.
 */
export interface FxGridLayoutProps {
  /** Count or template */
  columns?: number | string;
  /** rows */
  rows?: string;
  /** gap */
  gap?: number;
  /** columnGap */
  columnGap?: number;
  /** rowGap */
  rowGap?: number;
  /** areas */
  areas?: string;
  /** padding */
  padding?: number | string;
  /** children */
  children?: React.ReactNode;
  /** style */
  style?: React.CSSProperties;
}

export declare function FxGridLayout(props: FxGridLayoutProps): JSX.Element;
