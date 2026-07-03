import * as React from 'react';

/**
 * Multiline text input comparable to Xojo DesktopTextArea.
 */
export interface FxTextAreaProps {
  /** label */
  label?: string;
  /** value */
  value?: string;
  /** hintText */
  hintText?: string;
  /** helpText */
  helpText?: string;
  /** errorText */
  errorText?: string;
  /** requiredInput */
  requiredInput?: boolean;
  /** Default 3 */
  minLines?: number;
  /** Default 6 */
  maxLines?: number;
  /** readOnly */
  readOnly?: boolean;
  /** enabled */
  enabled?: boolean;
  /** maxLength */
  maxLength?: number;
  /** showCharacterCount */
  showCharacterCount?: boolean;
  /** reserveSupportingTextSpace */
  reserveSupportingTextSpace?: boolean;
  /** onChange */
  onChange?: (value: string) => void;
  /** onCommit */
  onCommit?: (value: string) => void;
  /** style */
  style?: React.CSSProperties;
}

export declare function FxTextArea(props: FxTextAreaProps): JSX.Element;
