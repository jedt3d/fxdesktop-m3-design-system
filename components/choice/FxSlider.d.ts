import * as React from 'react';

/**
 * Numeric range input comparable to Xojo DesktopSlider.
 */
export interface FxSliderProps {
  /** value */
  value?: number;
  /** min */
  min?: number;
  /** max */
  max?: number;
  /** Discrete steps */
  divisions?: number;
  /** step */
  step?: number;
  /** enabled */
  enabled?: boolean;
  /** Trailing readout */
  valueLabel?: string;
  /** onChange */
  onChange?: (value: number) => void;
  /** Committed value */
  onChangeEnd?: (value: number) => void;
  /** style */
  style?: React.CSSProperties;
}

export declare function FxSlider(props: FxSliderProps): JSX.Element;
