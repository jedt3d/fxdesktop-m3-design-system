import * as React from 'react';

/**
 * Checkbox comparable to Xojo DesktopCheckBox. Supports tristate via value null.
 */
export interface FxCheckBoxProps {
  /** label */
  label?: string;
  /** null = indeterminate when tristate */
  value?: boolean | null;
  /** tristate */
  tristate?: boolean;
  /** enabled */
  enabled?: boolean;
  /** onChange */
  onChange?: (value: boolean | null) => void;
  /** style */
  style?: React.CSSProperties;
}

export declare function FxCheckBox(props: FxCheckBoxProps): JSX.Element;
