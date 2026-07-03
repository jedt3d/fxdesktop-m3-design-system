import * as React from 'react';

/**
 * Single-select mode selector comparable to Xojo DesktopSegmentedButton.
 */
export interface FxSegmentedButtonProps {
  /** options */
  options?: Array<{ value: T; label: string; icon?: string; enabled?: boolean }>;
  /** value */
  value?: T;
  /** enabled */
  enabled?: boolean;
  /** onChange */
  onChange?: (value: T) => void;
  /** style */
  style?: React.CSSProperties;
}

export declare function FxSegmentedButton(props: FxSegmentedButtonProps): JSX.Element;
