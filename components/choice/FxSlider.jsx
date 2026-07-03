import React from 'react';
// build: phase5-range

/**
 * FxSlider — numeric range input (Xojo DesktopSlider). Single value, or a
 * two-thumb RANGE via the `range`/`rangeValue` props. Continuous or discrete
 * (divisions/step), optional trailing value label, onChangeStart/onChangeEnd.
 */
export function FxSlider({
  value = 0,
  range = false,
  rangeValue = [20, 60],
  min = 0,
  max = 100,
  divisions,
  step,
  enabled = true,
  valueLabel,
  onChange,
  onChangeStart,
  onChangeEnd,
  onRangeChange,
  style = {},
  ...rest
}) {
  const [val, setVal] = React.useState(value);
  const [rng, setRng] = React.useState(rangeValue);
  React.useEffect(() => setVal(value), [value]);
  React.useEffect(() => setRng(rangeValue), [rangeValue[0], rangeValue[1]]);
  const disabled = !enabled;
  const resolvedStep = step != null ? step : (divisions ? (max - min) / divisions : 'any');
  const pctOf = (v) => ((v - min) / (max - min)) * 100;

  if (range) {
    const [lo, hi] = rng;
    const setLo = (v) => { const nv = Math.min(Number(v), hi); const nr = [nv, hi]; setRng(nr); onRangeChange && onRangeChange(nr); };
    const setHi = (v) => { const nv = Math.max(Number(v), lo); const nr = [lo, nv]; setRng(nr); onRangeChange && onRangeChange(nr); };
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontFamily: 'var(--md-sys-typescale-font-plain)', ...style }}>
        <style>{`.fx-range::-webkit-slider-thumb{pointer-events:auto;-webkit-appearance:none;appearance:none;width:16px;height:16px;border-radius:50%;background:var(--md-sys-color-primary);cursor:pointer;border:2px solid var(--md-sys-color-surface-container-lowest)}.fx-range::-moz-range-thumb{pointer-events:auto;width:14px;height:14px;border-radius:50%;background:var(--md-sys-color-primary);cursor:pointer;border:2px solid var(--md-sys-color-surface-container-lowest)}.fx-range::-webkit-slider-runnable-track{background:transparent}.fx-range::-moz-range-track{background:transparent}`}</style>
        <div style={{ position: 'relative', flex: 1, height: 20 }}>
          <div style={{ position: 'absolute', top: 8, left: 0, right: 0, height: 4, borderRadius: 2, background: 'var(--md-sys-color-surface-container-highest)' }} />
          <div style={{ position: 'absolute', top: 8, height: 4, borderRadius: 2, left: pctOf(lo) + '%', width: (pctOf(hi) - pctOf(lo)) + '%', background: disabled ? 'var(--fx-control-disabled-fg)' : 'var(--md-sys-color-primary)' }} />
          <input type="range" className="fx-range" min={min} max={max} step={resolvedStep} value={lo} disabled={disabled}
            onChange={(e) => setLo(e.target.value)} onMouseUp={(e) => onChangeEnd && onChangeEnd([Number(e.target.value), hi])}
            style={rangeInput} />
          <input type="range" className="fx-range" min={min} max={max} step={resolvedStep} value={hi} disabled={disabled}
            onChange={(e) => setHi(e.target.value)} onMouseUp={(e) => onChangeEnd && onChangeEnd([lo, Number(e.target.value)])}
            style={rangeInput} />
        </div>
        <span style={{ minWidth: 62, textAlign: 'right', fontSize: 'var(--md-sys-typescale-body-small-size)', fontFamily: 'var(--fx-font-mono)', color: 'var(--md-sys-color-on-surface-variant)' }}>{valueLabel != null ? valueLabel : `${lo}–${hi}`}</span>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontFamily: 'var(--md-sys-typescale-font-plain)', ...style }} {...rest}>
      <input type="range" min={min} max={max} step={resolvedStep} value={val} disabled={disabled}
        onMouseDown={() => onChangeStart && onChangeStart(val)}
        onChange={(e) => { const v = Number(e.target.value); setVal(v); onChange && onChange(v); }}
        onMouseUp={(e) => onChangeEnd && onChangeEnd(Number(e.target.value))}
        onKeyUp={(e) => onChangeEnd && onChangeEnd(Number(e.target.value))}
        style={{ flex: 1, height: 4, cursor: disabled ? 'default' : 'pointer', accentColor: disabled ? 'var(--fx-control-disabled-fg)' : 'var(--md-sys-color-primary)' }} />
      {valueLabel != null && (
        <span style={{ minWidth: 40, textAlign: 'right', fontSize: 'var(--md-sys-typescale-body-small-size)', fontFamily: 'var(--fx-font-mono)', color: 'var(--md-sys-color-on-surface-variant)' }}>{valueLabel}</span>
      )}
    </div>
  );
}

const rangeInput = {
  position: 'absolute', top: 0, left: 0, width: '100%', height: 20, margin: 0,
  background: 'transparent', pointerEvents: 'none', accentColor: 'var(--md-sys-color-primary)', WebkitAppearance: 'none', appearance: 'none',
};
