import * as React from 'react';

/**
 * Indeterminate spinner comparable to Xojo DesktopProgressWheel.
 */
export interface FxProgressWheelProps {
  /** size */
  size?: number;
  /** strokeWidth */
  strokeWidth?: number;
  /** enabled */
  enabled?: boolean;
  /** style */
  style?: React.CSSProperties;
}

export declare function FxProgressWheel(props: FxProgressWheelProps): JSX.Element;
