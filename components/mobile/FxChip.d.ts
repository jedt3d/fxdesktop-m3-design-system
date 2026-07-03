import * as React from 'react';

/**
 * Material 3 chip: assist / filter (selectable) / input (removable). Both platforms.
 */
export interface FxChipProps {
  label?: string;
  /** Leading Material Symbols icon. */
  icon?: string;
  /** Selected state (filter chips). */
  selected?: boolean;
  kind?: 'assist' | 'filter' | 'input';
  enabled?: boolean;
  onClick?: () => void;
  /** Show a trailing × that calls this (input chips). */
  onRemove?: () => void;
  style?: React.CSSProperties;
}
export declare function FxChip(props: FxChipProps): JSX.Element;
