import React from 'react';
import { FxRadioButton } from './FxRadioButton.jsx';

/**
 * FxRadioGroup — managed exclusive option set comparable to Xojo DesktopRadioGroup.
 * options: [{ value, label, enabled }]. orientation: vertical | horizontal.
 */
export function FxRadioGroup({
  options = [],
  value,
  enabled = true,
  orientation = 'vertical',
  spacing = 8,
  onChange,
  style = {},
  ...rest
}) {
  return (
    <div
      role="radiogroup"
      style={{
        display: orientation === 'horizontal' ? 'flex' : 'grid',
        flexWrap: orientation === 'horizontal' ? 'wrap' : undefined,
        gap: spacing,
        ...style,
      }}
      {...rest}
    >
      {options.map((o) => (
        <FxRadioButton
          key={String(o.value)}
          label={o.label}
          value={o.value}
          selected={o.value === value}
          enabled={enabled && o.enabled !== false}
          onChange={onChange}
        />
      ))}
    </div>
  );
}
