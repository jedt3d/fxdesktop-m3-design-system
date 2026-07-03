import * as React from 'react';

/**
 * Hosted multi-column database lookup, comparable to Xojo's DesktopComboBox lookup
 * cell editor. Field opens a searchable mini record table; picking a row fills the
 * display value and returns the whole row.
 *
 * @startingPoint section="Forms" subtitle="Multi-column lookup field" viewport="360x120"
 */
export interface FxLookupComboBoxProps {
  /** Field label */
  label?: string;
  /** Current display value */
  value?: string;
  /** Lookup table columns */
  columns?: Array<{ id: string; caption: string; width?: number; mono?: boolean }>;
  /** Lookup rows: { id, cells } */
  rows?: Array<{ id: string; cells: Record<string, string | number> }>;
  /** Column id used as the field display; defaults to first column */
  displayColumn?: string;
  enabled?: boolean;
  helpText?: string;
  reserveSupportingTextSpace?: boolean;
  /** Fired with the selected row */
  onSelect?: (row: { id: string; cells: Record<string, any> }) => void;
  style?: React.CSSProperties;
}
export declare function FxLookupComboBox(props: FxLookupComboBoxProps): JSX.Element;
