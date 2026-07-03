import * as React from 'react';

/**
 * Dense row-oriented record table comparable to Xojo DesktopListBox. Sortable headers, row selection, keyboard traversal, boolean check cells.
 *
 * @startingPoint section="Data" subtitle="Sortable record table with selection" viewport="640x260"
 */
export interface FxListBoxProps {
  /** columns */
  columns?: Array<{ id: string; caption: string; width?: number; align?: "left"|"right"; mono?: boolean }>;
  /** rows */
  rows?: Array<{ id: string; cells: Record<string, string|number|boolean>; enabled?: boolean }>;
  /** selectedIds */
  selectedIds?: string[];
  /** selectionMode */
  selectionMode?: 'single' | 'multi';
  /** height */
  height?: number;
  /** onSelectionChange */
  onSelectionChange?: (ids: string[]) => void;
  /** style */
  style?: React.CSSProperties;
}

export declare function FxListBox(props: FxListBoxProps): JSX.Element;
