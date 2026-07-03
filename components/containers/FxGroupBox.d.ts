import * as React from 'react';

/**
 * Framed titled group container comparable to Xojo DesktopGroupBox.
 *
 */
export interface FxGroupBoxProps {
  /** title */
  title?: string;
  /** children */
  children?: React.ReactNode;
  /** contentStyle */
  contentStyle?: React.CSSProperties;
  /** style */
  style?: React.CSSProperties;
}

export declare function FxGroupBox(props: FxGroupBoxProps): JSX.Element;
