import * as React from 'react';

/**
 * Material Symbols (Outlined) glyph wrapper — closest web match to Flutter Material Icons. Intentional DS addition. Requires the Material Symbols stylesheet.
 */
export interface FxIconProps {
  /** Material Symbols icon name */
  name?: string;
  /** size */
  size?: number;
  /** color */
  color?: string;
  /** filled */
  filled?: boolean;
  /** weight */
  weight?: number;
  /** grade */
  grade?: number;
  /** style */
  style?: React.CSSProperties;
}

export declare function FxIcon(props: FxIconProps): JSX.Element;
