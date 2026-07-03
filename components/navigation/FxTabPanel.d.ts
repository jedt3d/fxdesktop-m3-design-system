import * as React from 'react';

/**
 * Visible tabbed container comparable to Xojo DesktopTabPanel.
 *
 */
export interface FxTabPanelProps {
  /** tabs */
  tabs?: string[];
  /** One node per tab, in order */
  children?: React.ReactNode;
  /** selectedIndex */
  selectedIndex?: number;
  /** onChange */
  onChange?: (index: number) => void;
  /** style */
  style?: React.CSSProperties;
}

export declare function FxTabPanel(props: FxTabPanelProps): JSX.Element;
