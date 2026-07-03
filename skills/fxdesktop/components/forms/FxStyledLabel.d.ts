import * as React from 'react';

/**
 * Label built from mixed styled text spans (Xojo styled-label pattern).
 */
export interface FxStyledLabelProps {
  /** spans */
  spans?: Array<{ text: string; bold?: boolean; italic?: boolean; color?: string; mono?: boolean; href?: string }>;
  /** style */
  style?: React.CSSProperties;
}

export declare function FxStyledLabel(props: FxStyledLabelProps): JSX.Element;
