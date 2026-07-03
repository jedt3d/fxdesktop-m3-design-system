import * as React from 'react';

/**
 * Desktop button comparable to Xojo DesktopButton. Filled / outlined / text prominence at three densities.
 *
 */
export interface FxButtonProps {
  /** Button text */
  label?: string;
  /** Optional leading Material Symbols icon name */
  icon?: string;
  /** Emphasis; default normal */
  prominence?: 'primary' | 'normal' | 'quiet';
  /** Control density; default regular */
  size?: 'compact' | 'regular' | 'large';
  /** disabled */
  disabled?: boolean;
  /** onClick */
  onClick?: () => void;
  /** style */
  style?: React.CSSProperties;
}

export declare function FxButton(props: FxButtonProps): JSX.Element;
