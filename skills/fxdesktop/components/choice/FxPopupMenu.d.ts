import * as React from 'react';

/**
 * Fixed-choice selector (no free text) comparable to Xojo DesktopPopupMenu.
 *
 * @startingPoint section="Forms" subtitle="Fixed-choice dropdown" viewport="320x120"
 */
export interface FxPopupMenuProps {
  /** label */
  label?: string;
  /** options */
  options?: string[];
  /** selectedValue */
  selectedValue?: string;
  /** enabled */
  enabled?: boolean;
  /** emptyText */
  emptyText?: string;
  /** helpText */
  helpText?: string;
  /** errorText */
  errorText?: string;
  /** reserveSupportingTextSpace */
  reserveSupportingTextSpace?: boolean;
  /** onChange */
  onChange?: (value: string) => void;
  /** style */
  style?: React.CSSProperties;
}

export declare function FxPopupMenu(props: FxPopupMenuProps): JSX.Element;
