import React from 'react';
import { FxIcon } from '../core/FxIcon.jsx';
import { RIBBON_ICONS } from './samples.js';

/**
 * FxRibbonIconView — resolves a ribbon `iconKey` to a Material Symbols glyph,
 * comparable to the FxDesktop ribbon icon renderer (Material/SVG/PNG/placeholder
 * sources). Unknown keys fall back to a neutral placeholder.
 */
export function FxRibbonIconView({ iconKey, size = 16, color = 'var(--md-sys-color-on-surface)', style = {}, ...rest }) {
  const name = RIBBON_ICONS[iconKey] || 'widgets';
  return <FxIcon name={name} size={size} color={color} style={style} {...rest} />;
}
