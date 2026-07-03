import * as React from 'react';

/**
 * Desktop button comparable to Xojo DesktopButton. Filled / outlined / text prominence at three densities.
 *
 * @startingPoint section="Forms" subtitle="Filled, outlined and text buttons" viewport="360x120"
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
