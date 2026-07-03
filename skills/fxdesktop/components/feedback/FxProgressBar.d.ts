import * as React from 'react';

/**
 * Determinate progress indicator comparable to Xojo DesktopProgressBar.
 */
export interface FxProgressBarProps {
  /** value */
  value?: number;
  /** min */
  min?: number;
  /** max */
  max?: number;
  /** enabled */
  enabled?: boolean;
  /** style */
  style?: React.CSSProperties;
}

export declare function FxProgressBar(props: FxProgressBarProps): JSX.Element;
