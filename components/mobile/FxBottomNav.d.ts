import * as React from 'react';

/**
 * Material 3 bottom navigation bar (mobile-only; desktop uses ribbon/rail).
 */
export interface FxBottomNavProps {
  /** Destinations: { value, label, icon }. */
  items?: Array<{ value: string; label: string; icon: string }>;
  /** Selected destination value. */
  value?: string;
  onChange?: (value: string) => void;
  style?: React.CSSProperties;
}
export declare function FxBottomNav(props: FxBottomNavProps): JSX.Element;
