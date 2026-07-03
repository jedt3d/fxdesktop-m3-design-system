import React from 'react';

/**
 * FxTextArea — multiline text input comparable to Xojo DesktopTextArea.
 * M3 outlined, floating label, helper/error text, min/max lines, char counter.
 */
export function FxTextArea({
  label,
  value = '',
  hintText,
  helpText,
  errorText,
  requiredInput = false,
  minLines = 3,
  maxLines = 6,
  readOnly = false,
  enabled = true,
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
  const lh = 18;

  const borderColor = disabled ? 'var(--md-sys-color-outline-variant)'
    : err ? 'var(--md-sys-color-error)'
    : focused ? 'var(--md-sys-color-primary)'
    : 'var(--md-sys-color-outline)';

  return (
    <div style={{ fontFamily: 'var(--md-sys-typescale-font-plain)', ...style }}>
      <div
        style={{
          position: 'relative',
          background: disabled ? 'var(--fx-control-disabled-bg)' : 'var(--fx-control-bg)',
          border: `1px solid ${borderColor}`,
          boxShadow: focused && !err ? 'inset 0 0 0 1px var(--md-sys-color-primary)' : 'none',
          borderRadius: 'var(--fx-radius-control)',
          padding: '9px 10px 7px',
          transition: 'border-color var(--fx-transition-control), box-shadow var(--fx-transition-control)',
        }}
      >
        <label
          style={{
            position: 'absolute',
            left: 10,
            top: floated ? -7 : 9,
            fontSize: floated ? 11 : 'var(--md-sys-typescale-body-medium-size)',
            lineHeight: 1,
            padding: floated ? '0 4px' : 0,
            background: floated ? (disabled ? 'transparent' : 'var(--fx-control-bg)') : 'transparent',
            color: err ? 'var(--md-sys-color-error)' : focused ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-on-surface-variant)',
            pointerEvents: 'none',
            transition: 'all var(--fx-transition-control)',
          }}
        >
          {label}{requiredInput ? ' *' : ''}
        </label>
        <textarea
          value={val}
          placeholder={focused ? hintText : ''}
          readOnly={readOnly}
          disabled={disabled}
          maxLength={maxLength}
          rows={minLines}
          onChange={(e) => { setVal(e.target.value); onChange && onChange(e.target.value); }}
          onFocus={() => setFocused(true)}
          onBlur={() => { setFocused(false); onCommit && onCommit(val); }}
          style={{
            display: 'block',
            width: '100%',
            boxSizing: 'border-box',
            resize: 'vertical',
            border: 'none',
            outline: 'none',
            background: 'transparent',
            font: 'inherit',
            fontSize: 'var(--md-sys-typescale-body-medium-size)',
            lineHeight: lh + 'px',
            minHeight: minLines * lh,
            maxHeight: maxLines * lh,
            color: disabled ? 'var(--fx-control-disabled-fg)' : 'var(--md-sys-color-on-surface)',
          }}
          {...rest}
        />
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
