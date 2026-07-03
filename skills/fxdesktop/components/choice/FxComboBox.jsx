import React from 'react';
import { FxIcon } from '../core/FxIcon.jsx';

/**
 * FxComboBox — editable text input with autocomplete suggestions, comparable to
 * Xojo DesktopComboBox. Free typing is allowed; the list filters as you type.
 */
export function FxComboBox({
  label,
  value = '',
  options = [],
  enabled = true,
  reserveSupportingTextSpace = false,
  helpText,
  errorText,
  onChange,
  onOptionSelected,
  style = {},
  ...rest
}) {
  const [val, setVal] = React.useState(value);
  const [open, setOpen] = React.useState(false);
  const [focused, setFocused] = React.useState(false);
  const ref = React.useRef(null);
  React.useEffect(() => setVal(value), [value]);
  React.useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  const disabled = !enabled;
  const err = !!errorText;
  const floated = focused || (val && String(val).length > 0);
  const support = errorText || helpText || (reserveSupportingTextSpace ? '\u00A0' : null);
  const filtered = options.filter((o) => o.toLowerCase().includes(String(val).toLowerCase()));

  const borderColor = disabled ? 'var(--md-sys-color-outline-variant)'
    : err ? 'var(--md-sys-color-error)'
    : (focused || open) ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-outline)';

  return (
    <div ref={ref} style={{ position: 'relative', fontFamily: 'var(--md-sys-typescale-font-plain)', ...style }}>
      <div style={{
        position: 'relative', display: 'flex', alignItems: 'center',
        height: 'var(--fx-control-h)', padding: '0 8px 0 10px',
        background: disabled ? 'var(--fx-control-disabled-bg)' : 'var(--fx-control-bg)',
        border: `1px solid ${borderColor}`,
        boxShadow: (focused || open) && !err ? 'inset 0 0 0 1px var(--md-sys-color-primary)' : 'none',
        borderRadius: 'var(--fx-radius-control)',
      }}>
        <label style={{
          position: 'absolute', left: 10,
          top: floated ? -7 : '50%', transform: floated ? 'none' : 'translateY(-50%)',
          fontSize: floated ? 11 : 'var(--md-sys-typescale-body-medium-size)', lineHeight: 1,
          padding: floated ? '0 4px' : 0, background: floated ? 'var(--fx-control-bg)' : 'transparent',
          color: err ? 'var(--md-sys-color-error)' : (focused || open) ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-on-surface-variant)',
          pointerEvents: 'none', transition: 'all var(--fx-transition-control)', whiteSpace: 'nowrap',
        }}>{label}</label>
        <input
          value={val} disabled={disabled}
          onChange={(e) => { setVal(e.target.value); setOpen(true); onChange && onChange(e.target.value); }}
          onFocus={() => { setFocused(true); setOpen(true); }}
          onBlur={() => setFocused(false)}
          style={{ flex: 1, minWidth: 0, border: 'none', outline: 'none', background: 'transparent', font: 'inherit', fontSize: 'var(--md-sys-typescale-body-medium-size)', color: disabled ? 'var(--fx-control-disabled-fg)' : 'var(--md-sys-color-on-surface)' }}
          {...rest}
        />
        <FxIcon name="arrow_drop_down" size={20} color="var(--md-sys-color-on-surface-variant)" style={{ cursor: 'pointer' }} onClick={() => !disabled && setOpen((o) => !o)} />
      </div>
      {open && filtered.length > 0 && (
        <div style={{
          position: 'absolute', zIndex: 40, top: 'calc(var(--fx-control-h) + 4px)', left: 0, minWidth: '100%',
          background: 'var(--md-sys-color-surface-container-lowest)', border: 'var(--fx-border)',
          borderRadius: 'var(--fx-radius-menu)', boxShadow: 'var(--fx-shadow-popover)', padding: 4, maxHeight: 220, overflowY: 'auto',
        }}>
          {filtered.map((opt) => (
            <div key={opt}
              onMouseDown={() => { setVal(opt); setOpen(false); onChange && onChange(opt); onOptionSelected && onOptionSelected(opt); }}
              style={{ padding: '6px 10px', fontSize: 13, borderRadius: 4, cursor: 'pointer', color: 'var(--md-sys-color-on-surface)' }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'var(--fx-state-hover)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
            >{opt}</div>
          ))}
        </div>
      )}
      {support && (
        <div style={{ padding: '3px 10px 0', minHeight: 15 }}>
          <span style={{ fontSize: 11, lineHeight: '15px', color: err ? 'var(--md-sys-color-error)' : 'var(--md-sys-color-on-surface-variant)' }}>{support}</span>
        </div>
      )}
    </div>
  );
}
