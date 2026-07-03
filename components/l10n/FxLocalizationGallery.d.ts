import * as React from 'react';

/**
 * One-window localization proof surface, comparable to Xojo's FxLocalizationGallery.
 * Locale switcher (EN / TH / JA / NE) + a key × locale matrix with the active locale
 * column highlighted. Proves Thai and other scripts render in IBM Plex Sans Thai.
 *
 * @startingPoint section="Localization" subtitle="Locale proof matrix (EN/TH/JA/NE)" viewport="720x360"
 */
export interface FxLocalizationGalleryProps {
  /** Rows of { key, en, th, ja, ne } */
  entries?: Array<{ key: string; en: string; th: string; ja: string; ne: string }>;
  /** Active locale */
  locale?: 'en' | 'th' | 'ja' | 'ne';
  onLocaleChange?: (locale: string) => void;
  style?: React.CSSProperties;
}
export declare function FxLocalizationGallery(props: FxLocalizationGalleryProps): JSX.Element;
