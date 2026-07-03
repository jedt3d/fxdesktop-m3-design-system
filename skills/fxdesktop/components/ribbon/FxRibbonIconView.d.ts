import * as React from 'react';

/**
 * Resolves a ribbon iconKey to a Material Symbols glyph, comparable to the FxDesktop ribbon icon renderer.
 */
export interface FxRibbonIconViewProps {
  /** iconKey */
  iconKey?: string;
  /** size */
  size?: number;
  /** color */
  color?: string;
  /** style */
  style?: React.CSSProperties;
}

export declare function FxRibbonIconView(props: FxRibbonIconViewProps): JSX.Element;
