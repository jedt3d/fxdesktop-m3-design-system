import * as React from 'react';

/**
 * Horizontal or vertical rule comparable to Xojo DesktopSeparator.
 */
export interface FxSeparatorProps {
  /** orientation */
  orientation?: 'horizontal' | 'vertical';
  /** thickness */
  thickness?: number;
  /** Defaults to gridline */
  color?: string;
  /** style */
  style?: React.CSSProperties;
}

export declare function FxSeparator(props: FxSeparatorProps): JSX.Element;
