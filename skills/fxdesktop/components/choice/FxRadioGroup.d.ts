import * as React from 'react';

/**
 * Managed exclusive option set comparable to Xojo DesktopRadioGroup.
 */
export interface FxRadioGroupProps {
  /** options */
  options?: Array<{ value: T; label: string; enabled?: boolean }>;
  /** value */
  value?: T;
  /** enabled */
  enabled?: boolean;
  /** orientation */
  orientation?: 'vertical' | 'horizontal';
  /** spacing */
  spacing?: number;
  /** onChange */
  onChange?: (value: T) => void;
  /** style */
  style?: React.CSSProperties;
}

export declare function FxRadioGroup(props: FxRadioGroupProps): JSX.Element;
