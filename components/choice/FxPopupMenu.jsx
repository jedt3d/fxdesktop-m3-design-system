import React from 'react';
import { FxIcon } from '../core/FxIcon.jsx';

/**
 * FxPopupMenu — fixed-choice selector (no free text) comparable to Xojo
 * DesktopPopupMenu. Outlined field with floating label, opens a menu list.
 */
export function FxPopupMenu({
  label,
  options = [],
  selectedValue,
  enabled = true,
  emptyText = 'No options',
  reserveSupportingTextSpace = false,
  helpText,
  errorText,
  onChange,
  style = {},
  ...rest
}) {
  const [open, setOpen] = React.useState(false);
  const [focused, setFocused] = React.useState(false);
  const ref = React.useRef(null);
  const disabled = !enabled;
  const err = !!errorText;
  const hasValue = selectedValue != null && selectedValue !== '';
  const floated = hasValue || open;
  const support = errorText || helpText || (reserveSupportingTextSpace ? '\u00A0' : null);

  React.useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  const borderColor = disabled ? 'var(--md-sys-color-outline-variant)'
    : err ? 'var(--md-sys-color-error)'
    : (focused || open) ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-outline)';

  return (
    <div ref={ref} style={{ position: 'relative', fontFamily: 'var(--md-sys-typescale-font-plain)', ...style }}>
      <button
        type="button"
        disabled={disabled}
        onClick={() => setOpen((o) => !o)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          position: 'relative', width: '100%', textAlign: 'left',
          display: 'flex', alignItems: 'center', gap: 6,
          height: 'var(--fx-control-h)', padding: '0 8px 0 10px',
          background: disabled ? 'var(--fx-control-disabled-bg)' : 'var(--fx-control-bg)',
          border: `1px solid ${borderColor}`,
          boxShadow: (focused || open) && !err ? 'inset 0 0 0 1px var(--md-sys-color-primary)' : 'none',
          borderRadius: 'var(--fx-radius-control)',
          font: 'inherit', fontSize: 'var(--md-sys-typescale-body-medium-size)',
          color: disabled ? 'var(--fx-control-disabled-fg)' : 'var(--md-sys-color-on-surface)',
          cursor: disabled ? 'default' : 'pointer', outline: 'none',
        }}
        {...rest}
      >
        <label style={{
          position: 'absolute', left: 10,
          top: floated ? -7 : '50%', transform: floated ? 'none' : 'translateY(-50%)',
          fontSize: floated ? 11 : 'var(--md-sys-typescale-body-medium-size)', lineHeight: 1,
          padding: floated ? '0 4px' : 0, background: floated ? 'var(--fx-control-bg)' : 'transparent',
          color: err ? 'var(--md-sys-color-error)' : (focused || open) ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-on-surface-variant)',
          pointerEvents: 'none', transition: 'all var(--fx-transition-control)', whiteSpace: 'nowrap',
        }}>{label}</label>
        <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {hasValue ? selectedValue : ''}
        </span>
        <FxIcon name={open ? 'arrow_drop_up' : 'arrow_drop_down'} size={20} color="var(--md-sys-color-on-surface-variant)" />
      </button>
      {open && (
        <div style={{
          position: 'absolute', zIndex: 40, top: 'calc(var(--fx-control-h) + 4px)', left: 0, minWidth: '100%',
          background: 'var(--md-sys-color-surface-container-lowest)',
          border: 'var(--fx-border)', borderRadius: 'var(--fx-radius-menu)',
          boxShadow: 'var(--fx-shadow-popover)', padding: 4, maxHeight: 260, overflowY: 'auto',
        }}>
          {options.length === 0 && <div style={{ padding: '7px 10px', fontSize: 13, color: 'var(--md-sys-color-on-surface-variant)' }}>{emptyText}</div>}
          {options.map((opt) => {
            const sel = opt === selectedValue;
            return (
              <div key={String(opt)}
                onClick={() => { onChange && onChange(opt); setOpen(false); }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  padding: '6px 10px', fontSize: 13, borderRadius: 4, cursor: 'pointer',
                  background: sel ? 'var(--fx-state-selected)' : 'transparent',
                  color: 'var(--md-sys-color-on-surface)',
                }}
                onMouseEnter={(e) => { if (!sel) e.currentTarget.style.background = 'var(--fx-state-hover)'; }}
                onMouseLeave={(e) => { if (!sel) e.currentTarget.style.background = 'transparent'; }}
              >
                <FxIcon name="check" size={16} color={sel ? 'var(--md-sys-color-primary)' : 'transparent'} />
                {opt}
              </div>
            );
          })}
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
