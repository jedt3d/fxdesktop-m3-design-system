import * as React from 'react';

/**
 * Collapsible section comparable to Xojo disclosure UI.
 */
export interface FxDisclosureTriangleProps {
  /** title */
  title?: string;
  /** expanded */
  expanded?: boolean;
  /** enabled */
  enabled?: boolean;
  /** onChange */
  onChange?: (expanded: boolean) => void;
  /** children */
  children?: React.ReactNode;
  /** style */
  style?: React.CSSProperties;
}

export declare function FxDisclosureTriangle(props: FxDisclosureTriangleProps): JSX.Element;
