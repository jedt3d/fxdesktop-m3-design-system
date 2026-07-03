import * as React from 'react';

/**
 * CSS-flexbox-like layout manager comparable to Xojo DesktopFlexLayoutManager. Wrap children in FxFlexItem for grow/basis.
 */
export interface FxFlexLayoutProps {
  /** direction */
  direction?: 'row' | 'column';
  /** gap */
  gap?: number;
  /** padding */
  padding?: number | string;
  /** align-items */
  align?: string;
  /** justify-content */
  justify?: string;
  /** wrap */
  wrap?: boolean;
  /** children */
  children?: React.ReactNode;
  /** style */
  style?: React.CSSProperties;
}

export declare function FxFlexLayout(props: FxFlexLayoutProps): JSX.Element;
