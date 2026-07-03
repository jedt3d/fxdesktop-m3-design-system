import React from 'react';
import { FxIcon } from '../core/FxIcon.jsx';

/**
 * FxTextField — single-line text input comparable to Xojo DesktopTextField.
 * M3 outlined field, desktop-dense (34px). Floating label, helper/error text,
 * required asterisk, prefix/suffix icons, optional character counter.
 */
export function FxTextField({
  label,
  value = '',
  hintText,
  helpText,
  errorText,
  requiredInput = false,
  prefixIcon,
  suffixIcon,
  readOnly = false,
  enabled = true,
  obscureText = false,
  maxLength,
  showCharacterCount = false,
  reserveSupportingTextSpace = false,
  onChange,
  onCommit,
  style = {},
  ...rest
}) {
  const [val, setVal] = React.useState(value);
  const [focused, setFocused] = React.useState(false);
  React.useEffect(() => setVal(value), [value]);

  const disabled = !enabled;
  const err = !!errorText;
  const floated = focused || (val != null && String(val).length > 0) || !!hintText;
  const support = errorText || helpText || (reserveSupportingTextSpace ? '\u00A0' : null);

  const borderColor = disabled ? 'var(--md-sys-color-outline-variant)'
    : err ? 'var(--md-sys-color-error)'
    : focused ? 'var(--md-sys-color-primary)'
    : 'var(--md-sys-color-outline)';

  return (
    <div style={{ fontFamily: 'var(--md-sys-typescale-font-plain)', ...style }}>
      <div
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          height: 'var(--fx-control-h)',
          background: disabled ? 'var(--fx-control-disabled-bg)' : 'var(--fx-control-bg)',
          border: `1px solid ${borderColor}`,
          boxShadow: focused && !err ? 'inset 0 0 0 1px var(--md-sys-color-primary)' : 'none',
          borderRadius: 'var(--fx-radius-control)',
          padding: '0 10px',
          transition: 'border-color var(--fx-transition-control), box-shadow var(--fx-transition-control)',
        }}
      >
        {prefixIcon && <FxIcon name={prefixIcon} size={18} color="var(--md-sys-color-on-surface-variant)" style={{ marginRight: 6 }} />}
        <label
          style={{
            position: 'absolute',
            left: prefixIcon ? 32 : 10,
            top: floated ? -7 : '50%',
            transform: floated ? 'none' : 'translateY(-50%)',
            fontSize: floated ? 11 : 'var(--md-sys-typescale-body-medium-size)',
            lineHeight: 1,
            padding: floated ? '0 4px' : 0,
            background: floated ? (disabled ? 'transparent' : 'var(--fx-control-bg)') : 'transparent',
            color: err ? 'var(--md-sys-color-error)' : focused ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-on-surface-variant)',
            pointerEvents: 'none',
            transition: 'all var(--fx-transition-control)',
            whiteSpace: 'nowrap',
          }}
        >
          {label}{requiredInput ? ' *' : ''}
        </label>
        <input
          type={obscureText ? 'password' : 'text'}
          value={val}
          placeholder={focused ? hintText : ''}
          readOnly={readOnly}
          disabled={disabled}
          maxLength={maxLength}
          onChange={(e) => { setVal(e.target.value); onChange && onChange(e.target.value); }}
          onFocus={() => setFocused(true)}
          onBlur={() => { setFocused(false); onCommit && onCommit(val); }}
          style={{
            flex: 1,
            minWidth: 0,
            border: 'none',
            outline: 'none',
            background: 'transparent',
            font: 'inherit',
            fontSize: 'var(--md-sys-typescale-body-medium-size)',
            color: disabled ? 'var(--fx-control-disabled-fg)' : 'var(--md-sys-color-on-surface)',
          }}
          {...rest}
        />
        {suffixIcon && <FxIcon name={suffixIcon} size={18} color="var(--md-sys-color-on-surface-variant)" style={{ marginLeft: 6, cursor: 'pointer' }} />}
      </div>
      {(support || showCharacterCount) && (
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, padding: '3px 10px 0', minHeight: 15 }}>
          <span style={{ fontSize: 11, lineHeight: '15px', color: err ? 'var(--md-sys-color-error)' : 'var(--md-sys-color-on-surface-variant)' }}>{support}</span>
          {showCharacterCount && maxLength && (
            <span style={{ fontSize: 11, lineHeight: '15px', color: 'var(--md-sys-color-on-surface-variant)', fontFamily: 'var(--fx-font-mono)', whiteSpace: 'nowrap' }}>
              {String(val).length}/{maxLength}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
