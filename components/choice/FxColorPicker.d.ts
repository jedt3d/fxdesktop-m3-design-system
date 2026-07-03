import * as React from 'react';

/**
 * Nullable color selector (Xojo DesktopColorPicker). Compact swatch button opens
 * a full dialog: palette + Hue/Saturation/Value sliders + validated RGB hex input
 * + preview + No color / Cancel / Apply.
 */
export interface FxColorPickerProps {
  /** Field label shown beside the swatch. */
  label?: string;
  /** Current color as #RRGGBB, or null for no color. */
  value?: string | null;
  /** Whether the picker can be opened. */
  enabled?: boolean;
  /** Fired as the selection changes / is applied (null = no color). */
  onChange?: (value: string | null) => void;
  /** Fired when a new color is committed via Apply. */
  onCommit?: (value: string | null) => void;
  style?: React.CSSProperties;
}

export declare function FxColorPicker(props: FxColorPickerProps): JSX.Element;
