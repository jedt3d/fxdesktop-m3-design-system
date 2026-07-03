import * as React from 'react';

/**
 * Office/Explorer-style ribbon comparable to FxRibbonToolbar. Application button, tab strip, flat command band with large/medium/small commands, split/dropdown affordances, column breaks and divider-separated groups.
 *
 * @startingPoint section="Ribbon" subtitle="Explorer-style command ribbon" viewport="900x150"
 */
export interface FxRibbonToolbarProps {
  /** Defaults to the Explorer sample */
  definition?: FxRibbonDefinition;
  /** activeTabIndex */
  activeTabIndex?: number;
  /** collapsed */
  collapsed?: boolean;
  /** Fired on command activation */
  onEvent?: (tag: string) => void;
  /** onTabChange */
  onTabChange?: (index: number) => void;
  /** style */
  style?: React.CSSProperties;
}

export declare function FxRibbonToolbar(props: FxRibbonToolbarProps): JSX.Element;
