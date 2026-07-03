import * as React from 'react';

/**
 * Single radio option comparable to Xojo DesktopRadioButton.
 */
export interface FxRadioButtonProps {
  /** label */
  label?: string;
  /** This option value */
  value?: T;
  /** selected */
  selected?: boolean;
  /** enabled */
  enabled?: boolean;
  /** onChange */
  onChange?: (value: T) => void;
  /** style */
  style?: React.CSSProperties;
}

export declare function FxRadioButton(props: FxRadioButtonProps): JSX.Element;
