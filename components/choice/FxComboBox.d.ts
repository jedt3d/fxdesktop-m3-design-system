import * as React from 'react';

/**
 * Editable text input with autocomplete comparable to Xojo DesktopComboBox.
 */
export interface FxComboBoxProps {
  /** label */
  label?: string;
  /** value */
  value?: string;
  /** Autocomplete suggestions */
  options?: string[];
  /** enabled */
  enabled?: boolean;
  /** helpText */
  helpText?: string;
  /** errorText */
  errorText?: string;
  /** reserveSupportingTextSpace */
  reserveSupportingTextSpace?: boolean;
  /** onChange */
  onChange?: (value: string) => void;
  /** onOptionSelected */
  onOptionSelected?: (value: string) => void;
  /** style */
  style?: React.CSSProperties;
}

export declare function FxComboBox(props: FxComboBoxProps): JSX.Element;
