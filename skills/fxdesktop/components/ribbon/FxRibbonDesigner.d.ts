import * as React from 'react';

/**
 * Embeddable visual designer for a ribbon definition comparable to FxRibbonDesigner. Structure tree + live preview + inspector + JSON.
 *
 * @startingPoint section="Ribbon" subtitle="Ribbon designer: tree + preview + inspector + JSON" viewport="980x460"
 */
export interface FxRibbonDesignerProps {
  /** definition */
  definition?: FxRibbonDefinition;
  /** style */
  style?: React.CSSProperties;
}

export declare function FxRibbonDesigner(props: FxRibbonDesignerProps): JSX.Element;
