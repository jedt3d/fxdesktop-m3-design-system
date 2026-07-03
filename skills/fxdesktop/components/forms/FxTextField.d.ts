import * as React from 'react';

/**
 * Single-line text input comparable to Xojo DesktopTextField. M3 outlined, dense 34px, floating label.
 *
 * @startingPoint section="Forms" subtitle="Outlined text field with validation" viewport="360x120"
 */
export interface FxTextFieldProps {
  /** label */
  label?: string;
  /** value */
  value?: string;
  /** Placeholder shown on focus */
  hintText?: string;
  /** Supporting text */
  helpText?: string;
  /** Error state + message */
  errorText?: string;
  /** Appends * */
  requiredInput?: boolean;
  /** prefixIcon */
  prefixIcon?: string;
  /** suffixIcon */
  suffixIcon?: string;
  /** readOnly */
  readOnly?: boolean;
  /** enabled */
  enabled?: boolean;
  /** Password */
  obscureText?: boolean;
  /** maxLength */
  maxLength?: number;
  /** showCharacterCount */
  showCharacterCount?: boolean;
  /** Keep one helper line for row rhythm */
  reserveSupportingTextSpace?: boolean;
  /** onChange */
  onChange?: (value: string) => void;
  /** On blur / Enter */
  onCommit?: (value: string) => void;
  /** style */
  style?: React.CSSProperties;
}

export declare function FxTextField(props: FxTextFieldProps): JSX.Element;
