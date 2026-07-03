import * as React from 'react';

/**
 * Generator-friendly indexed card stack; pair with an external selector.
 */
export interface FxCardContainerProps {
  /** children */
  children?: React.ReactNode;
  /** selectedIndex */
  selectedIndex?: number;
  /** style */
  style?: React.CSSProperties;
}

export declare function FxCardContainer(props: FxCardContainerProps): JSX.Element;
