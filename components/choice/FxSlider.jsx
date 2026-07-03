import React from 'react';

/**
 * FxSlider — numeric range input comparable to Xojo DesktopSlider.
 * Continuous or discrete (divisions). Optional trailing value label.
 */
export function FxSlider({
  value = 0,
  min = 0,
  max = 100,
  divisions,
  step,
  enabled = true,
  valueLabel,
  onChange,
  onChangeEnd,
  style = {},
  ...rest
}) {
  const [val, setVal] = React.useState(value);
  React.useEffect(() => setVal(value), [value]);
  const disabled = !enabled;
  const resolvedStep = step != null ? step : (divisions ? (max - min) / divisions : 'any');

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontFamily: 'var(--md-sys-typescale-font-plain)', ...style }}>
      <input
        type="range"
        min={min} max={max} step={resolvedStep} value={val} disabled={disabled}
        onChange={(e) => { const v = Number(e.target.value); setVal(v); onChange && onChange(v); }}
        onMouseUp={(e) => onChangeEnd && onChangeEnd(Number(e.target.value))}
        onKeyUp={(e) => onChangeEnd && onChangeEnd(Number(e.target.value))}
        style={{
          flex: 1, height: 4, cursor: disabled ? 'default' : 'pointer',
          accentColor: disabled ? 'var(--fx-control-disabled-fg)' : 'var(--md-sys-color-primary)',
        }}
        {...rest}
      />
      {valueLabel != null && (
        <span style={{
          minWidth: 40, textAlign: 'right', fontSize: 'var(--md-sys-typescale-body-small-size)',
          fontFamily: 'var(--fx-font-mono)', color: 'var(--md-sys-color-on-surface-variant)',
        }}>{valueLabel}</span>
      )}
    </div>
  );
}
