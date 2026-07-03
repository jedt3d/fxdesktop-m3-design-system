import * as React from 'react';

/**
 * Material 3 floating action button (mobile-only pattern; desktop uses FxButton).
 * @startingPoint section="Mobile" subtitle="M3 floating action button" viewport="200x160"
 */
export interface FxFabProps {
  /** Material Symbols icon name. */
  icon?: string;
  /** Optional label → extended FAB. */
  label?: string;
  size?: 'small' | 'regular' | 'large';
  color?: 'primary' | 'secondary' | 'tertiary';
  onClick?: () => void;
  style?: React.CSSProperties;
}
export declare function FxFab(props: FxFabProps): JSX.Element;
