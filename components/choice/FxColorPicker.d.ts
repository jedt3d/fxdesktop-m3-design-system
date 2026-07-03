import * as React from 'react';

/**
 * Nullable color selector comparable to Xojo DesktopColorPicker with an explicit No-color action.
 */
export interface FxColorPickerProps {
  /** label */
  label?: string;
  /** Hex or null for no color */
  value?: string | null;
  /** enabled */
  enabled?: boolean;
  /** onChange */
  onChange?: (value: string | null) => void;
  /** style */
  style?: React.CSSProperties;
}

export declare function FxColorPicker(props: FxColorPickerProps): JSX.Element;
