import * as React from 'react';

/**
 * Column descriptor for FxListBox.
 */
export interface FxListBoxColumn {
  /** Stable column id (matches a key in each row's cells). */
  id: string;
  /** Header caption. */
  caption: string;
  /** Preferred width in px. */
  width?: number;
  /** Minimum width when resizing (default 48). */
  minWidth?: number;
  /** Cell alignment; numeric columns auto right-align when unset. */
  align?: 'left' | 'right';
  /** Whether cells can be inline-edited (default true unless set false). */
  editable?: boolean;
  /** Whether the header sorts (default true). */
  sortable?: boolean;
  /** Whether the column is shown (default true). */
  visible?: boolean;
  /** Cell type: text | number | boolean (checkbox) | choice (dropdown editor). */
  type?: 'text' | 'number' | 'boolean' | 'choice';
  /** Options for a choice column. */
  options?: string[];
  /** Wrap long text and grow row height. */
  lineWrap?: boolean;
  /** Render inline styled text: <b>/<i>/<u> and **bold** *italic* ~underline~. */
  supportStyledText?: boolean;
  /** Render cell values in the mono face. */
  mono?: boolean;
}

/**
 * Row descriptor for FxListBox.
 */
export interface FxListBoxRow {
  /** Stable row id. */
  id: string;
  /** Cell values keyed by column id. A value ending in "%" renders a progress bar; "true"/"false" renders a checkbox. */
  cells: Record<string, string | number | boolean>;
  /** Whether the row is interactive (default true). */
  enabled?: boolean;
  /** Optional fixed row height. */
  height?: number;
}

/**
 * Dense, row-oriented record table (Xojo DesktopListBox) with the full FxDesktop
 * line-of-business behavior: sortable headers, single/multi selection, keyboard
 * traversal, crosshair active-row/column highlight, column resize + double-click
 * auto-fit (50%-cap → auto-wrap), inline cell editing (text/choice/boolean) with
 * Tab-to-next-cell, TSV copy, validation errors, conditional cell colors,
 * percentage bars, implicit checkboxes, smart numeric alignment, styled cell
 * text, and loading/empty/error states.
 *
 * @startingPoint section="Data" subtitle="Line-of-business record table" viewport="640x300"
 */
export interface FxListBoxProps {
  columns?: FxListBoxColumn[];
  rows?: FxListBoxRow[];
  /** Selected row ids. */
  selectedIds?: string[];
  /** single = one row; multi = Ctrl/Cmd-click toggle + Shift-click range. */
  selectionMode?: 'single' | 'multi';
  /** Overall control height in px. */
  height?: number;
  /** Header row height (default 30). */
  headerHeight?: number;
  /** Default row height (default 30). */
  rowHeight?: number;
  /** Draw row/column separators (default true). */
  showGridLines?: boolean;
  /** Externally controlled sort column. */
  sortedColumnId?: string;
  /** Externally controlled sort direction. */
  sortAscending?: boolean;
  /** Presentation state. */
  state?: 'ready' | 'loading' | 'empty' | 'error';
  /** Message for the error state. */
  errorText?: string;
  /** Message for the empty state. */
  emptyText?: string;
  /** Validation errors keyed by rowId → columnId → message (red border + icon + tooltip). */
  validationErrors?: Record<string, Record<string, string>>;
  /** Conditional cell background: return a CSS color or null. */
  cellBackgroundColorBuilder?: (rowId: string, columnId: string, value: unknown) => string | null;
  /** Selection change callback. */
  onSelectionChange?: (ids: string[]) => void;
  /** Committed inline edit callback. */
  onCellEdited?: (rowId: string, columnId: string, value: unknown) => void;
  /** Sort change callback. */
  onSortChanged?: (columnId: string, ascending: boolean) => void;
  /** Column resize / auto-fit callback. */
  onColumnResized?: (columnId: string, width: number) => void;
  style?: React.CSSProperties;
}

export declare function FxListBox(props: FxListBoxProps): JSX.Element;
