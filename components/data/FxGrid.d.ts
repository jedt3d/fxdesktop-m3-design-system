import * as React from 'react';

/** Column descriptor for FxGrid. */
export interface FxGridColumn {
  id: string;
  caption?: string;
  width?: number;
  align?: 'left' | 'right';
  editable?: boolean;
  type?: 'text' | 'number' | 'boolean';
  mono?: boolean;
}

/** Row descriptor for FxGrid. */
export interface FxGridRow {
  id: string;
  cells: Record<string, string | number | boolean>;
}

/**
 * Dense, cell-oriented data grid (Xojo DesktopGrid). Selection modes
 * none | cell | row | range (drag or Shift-click a rectangle); double-click to
 * inline-edit text/number cells; click a boolean cell to toggle.
 *
 * @startingPoint section="Data" subtitle="Editable cell grid with range select" viewport="640x300"
 */
export interface FxGridProps {
  columns?: FxGridColumn[];
  rows?: FxGridRow[];
  height?: number;
  /** none | cell | row | range (default cell). */
  selectionMode?: 'none' | 'cell' | 'row' | 'range';
  /** Committed inline edit: { rowId, columnId, value }. */
  onCellChange?: (e: { rowId: string; columnId: string; value: unknown }) => void;
  /** Selection change: { mode, anchor:{r,c}, focus:{r,c} }. */
  onSelectionChange?: (sel: { mode: string; anchor: { r: number; c: number }; focus: { r: number; c: number } }) => void;
  style?: React.CSSProperties;
}

export declare function FxGrid(props: FxGridProps): JSX.Element;
