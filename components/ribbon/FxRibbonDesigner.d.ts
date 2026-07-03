import * as React from 'react';

/**
 * Embeddable visual designer for a ribbon definition comparable to FxRibbonDesigner. Structure tree + live preview + inspector + JSON.
 *
 */
export interface FxRibbonDesignerProps {
  /** definition */
  definition?: FxRibbonDefinition;
  /** style */
  style?: React.CSSProperties;
}

export declare function FxRibbonDesigner(props: FxRibbonDesignerProps): JSX.Element;
