import * as React from 'react';

/**
 * Date / time / date-time picker comparable to Xojo DesktopDateTimePicker.
 */
export interface FxDateTimePickerProps {
  /** label */
  label?: string;
  /** value */
  value?: Date | string | null;
  /** mode */
  mode?: 'date' | 'time' | 'datetime';
  /** enabled */
  enabled?: boolean;
  /** helpText */
  helpText?: string;
  /** errorText */
  errorText?: string;
  /** reserveSupportingTextSpace */
  reserveSupportingTextSpace?: boolean;
  /** onChange */
  onChange?: (value: Date | null) => void;
  /** style */
  style?: React.CSSProperties;
}

export declare function FxDateTimePicker(props: FxDateTimePickerProps): JSX.Element;
