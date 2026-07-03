import * as React from 'react';

/**
 * Numeric range input (Xojo DesktopSlider). Single value, or a two-thumb RANGE
 * via `range` + `rangeValue`. Continuous or discrete (divisions/step), optional
 * trailing value label, and onChangeStart / onChangeEnd commit callbacks.
 */
export interface FxSliderProps {
  /** Current value (single mode). */
  value?: number;
  /** Enable the two-thumb range variant. */
  range?: boolean;
  /** [low, high] values for range mode. */
  rangeValue?: [number, number];
  min?: number;
  max?: number;
  /** Number of discrete divisions between min and max. */
  divisions?: number;
  /** Explicit step (overrides divisions). */
  step?: number;
  enabled?: boolean;
  /** Trailing readout label; defaults to "lo–hi" in range mode. */
  valueLabel?: string;
  /** Single-mode change. */
  onChange?: (value: number) => void;
  /** Fired when a single-mode drag begins. */
  onChangeStart?: (value: number) => void;
  /** Committed value on release (number, or [lo,hi] in range mode). */
  onChangeEnd?: (value: number | [number, number]) => void;
  /** Range-mode change. */
  onRangeChange?: (value: [number, number]) => void;
  style?: React.CSSProperties;
}

export declare function FxSlider(props: FxSliderProps): JSX.Element;
