import * as React from 'react';

/**
 * Dense cell-oriented data grid comparable to Xojo DesktopGrid. Cell selection, double-click inline edit, boolean toggle cells.
 *
 * @startingPoint section="Data" subtitle="Editable cell grid" viewport="640x260"
 */
export interface FxGridProps {
  /** columns */
  columns?: Array<{ id: string; caption: string; width?: number; align?: "left"|"right"; type?: "text"|"number"|"boolean"; editable?: boolean; mono?: boolean }>;
  /** rows */
  rows?: Array<{ id: string; cells: Record<string, any> }>;
  /** height */
  height?: number;
  /** onCellChange */
  onCellChange?: (e: { rowId: string; columnId: string; value: any }) => void;
  /** style */
  style?: React.CSSProperties;
}

export declare function FxGrid(props: FxGridProps): JSX.Element;
