import * as React from 'react';

/**
 * Headless indexed page container comparable to Xojo DesktopPagePanel; hidden children stay mounted.
 */
export interface FxPagePanelProps {
  /** children */
  children?: React.ReactNode;
  /** selectedIndex */
  selectedIndex?: number;
  /** style */
  style?: React.CSSProperties;
}

export declare function FxPagePanel(props: FxPagePanelProps): JSX.Element;
