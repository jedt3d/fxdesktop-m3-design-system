import * as React from 'react';

/**
 * Static text label comparable to Xojo DesktopLabel.
 */
export interface FxLabelProps {
  /** text */
  text?: string;
  /** alignment */
  alignment?: 'left' | 'center' | 'right';
  /** Dim when false */
  enabled?: boolean;
  /** Wrap vs ellipsis */
  multiline?: boolean;
  /** style */
  style?: React.CSSProperties;
}

export declare function FxLabel(props: FxLabelProps): JSX.Element;
