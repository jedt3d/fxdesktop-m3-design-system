import React from 'react';
import { FxIcon } from '../core/FxIcon.jsx';

function fmt(value, mode) {
  if (!value) return '';
  const d = value instanceof Date ? value : new Date(value);
  if (isNaN(d)) return '';
  const date = d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: '2-digit' });
  const time = d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
  if (mode === 'time') return time;
  if (mode === 'datetime') return date + ' · ' + time;
  return date;
}

function toInput(value, mode) {
  if (!value) return '';
  const d = value instanceof Date ? value : new Date(value);
  if (isNaN(d)) return '';
  const p = (n) => String(n).padStart(2, '0');
  const dt = `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
  const tm = `${p(d.getHours())}:${p(d.getMinutes())}`;
  if (mode === 'time') return tm;
  if (mode === 'datetime') return `${dt}T${tm}`;
  return dt;
}

/**
 * FxDateTimePicker — date / time / date-time picker comparable to Xojo
 * DesktopDateTimePicker. Outlined field with a calendar or clock affordance;
 * mode: date | time | datetime.
 */
export function FxDateTimePicker({
  label,
  value = null,
  mode = 'date',
  enabled = true,
  reserveSupportingTextSpace = false,
  helpText,
  errorText,
  onChange,
  style = {},
  ...rest
}) {
  const [focused, setFocused] = React.useState(false);
  const inputRef = React.useRef(null);
  const disabled = !enabled;
  const err = !!errorText;
  const display = fmt(value, mode);
  const floated = focused || !!display;
  const support = errorText || helpText || (reserveSupportingTextSpace ? '\u00A0' : null);
  const icon = mode === 'time' ? 'schedule' : 'calendar_today';
  const inputType = mode === 'time' ? 'time' : mode === 'datetime' ? 'datetime-local' : 'date';

  const borderColor = disabled ? 'var(--md-sys-color-outline-variant)'
    : err ? 'var(--md-sys-color-error)'
    : focused ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-outline)';

  return (
    <div style={{ fontFamily: 'var(--md-sys-typescale-font-plain)', ...style }}>
      <div
        onClick={() => { if (!disabled && inputRef.current) { inputRef.current.showPicker ? inputRef.current.showPicker() : inputRef.current.focus(); } }}
        style={{
          position: 'relative', display: 'flex', alignItems: 'center',
          height: 'var(--fx-control-h)', padding: '0 8px 0 10px',
          background: disabled ? 'var(--fx-control-disabled-bg)' : 'var(--fx-control-bg)',
          border: `1px solid ${borderColor}`,
          boxShadow: focused && !err ? 'inset 0 0 0 1px var(--md-sys-color-primary)' : 'none',
          borderRadius: 'var(--fx-radius-control)', cursor: disabled ? 'default' : 'pointer',
        }}
      >
        <label style={{
          position: 'absolute', left: 10,
          top: floated ? -7 : '50%', transform: floated ? 'none' : 'translateY(-50%)',
          fontSize: floated ? 11 : 'var(--md-sys-typescale-body-medium-size)', lineHeight: 1,
          padding: floated ? '0 4px' : 0, background: floated ? 'var(--fx-control-bg)' : 'transparent',
          color: err ? 'var(--md-sys-color-error)' : focused ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-on-surface-variant)',
          pointerEvents: 'none', transition: 'all var(--fx-transition-control)', whiteSpace: 'nowrap',
        }}>{label}</label>
        <span style={{ flex: 1, fontSize: 'var(--md-sys-typescale-body-medium-size)', color: disabled ? 'var(--fx-control-disabled-fg)' : 'var(--md-sys-color-on-surface)' }}>{display}</span>
        <FxIcon name={icon} size={18} color="var(--md-sys-color-on-surface-variant)" />
        <input
          ref={inputRef} type={inputType} disabled={disabled}
          value={toInput(value, mode)}
          onChange={(e) => { onChange && onChange(e.target.value ? new Date(e.target.value) : null); }}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          style={{ position: 'absolute', inset: 0, opacity: 0, pointerEvents: 'none', width: '100%' }}
          {...rest}
        />
      </div>
      {support && (
        <div style={{ padding: '3px 10px 0', minHeight: 15 }}>
          <span style={{ fontSize: 11, lineHeight: '15px', color: err ? 'var(--md-sys-color-error)' : 'var(--md-sys-color-on-surface-variant)' }}>{support}</span>
        </div>
      )}
    </div>
  );
}
