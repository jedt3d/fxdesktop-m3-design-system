import * as React from 'react';

/**
 * Material 3 bottom navigation bar (mobile-only; desktop uses ribbon/rail).
 * @startingPoint section="Mobile" subtitle="M3 bottom navigation" viewport="380x80"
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
