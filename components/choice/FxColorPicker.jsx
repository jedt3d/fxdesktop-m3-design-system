import React from 'react';
import { FxIcon } from '../core/FxIcon.jsx';

const PALETTE = ['#000000','#4b5563','#ffffff','#ef4444','#f97316','#eab308','#22c55e','#06b6d4','#3b82f6','#8b5cf6','#ec4899','#a855f7'];

/**
 * FxColorPicker — nullable color selector comparable to Xojo DesktopColorPicker.
 * Compact swatch button; opens a palette popover with an explicit No-color action.
 */
export function FxColorPicker({ label, value = null, enabled = true, onChange, style = {}, ...rest }) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef(null);
  const disabled = !enabled;
  React.useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  const hex = value ? value.toUpperCase() : 'No color';

  return (
    <div ref={ref} style={{ position: 'relative', display: 'inline-block', fontFamily: 'var(--md-sys-typescale-font-plain)', ...style }}>
      <button type="button" disabled={disabled} onClick={() => setOpen((o) => !o)}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          height: 'var(--fx-control-h)', padding: '0 10px',
          background: 'var(--fx-control-bg)', border: '1px solid var(--md-sys-color-outline)',
          borderRadius: 'var(--fx-radius-control)', cursor: disabled ? 'default' : 'pointer',
          font: 'inherit', fontSize: 'var(--md-sys-typescale-body-small-size)',
          color: disabled ? 'var(--fx-control-disabled-fg)' : 'var(--md-sys-color-on-surface)', outline: 'none',
        }} {...rest}>
        <span style={{
          width: 16, height: 16, borderRadius: 'var(--fx-radius-swatch)', flex: '0 0 auto',
          border: '1px solid var(--md-sys-color-outline)',
          background: value || 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          {!value && <FxIcon name="close" size={12} color="var(--md-sys-color-outline)" />}
        </span>
        <span>{label}: <span style={{ fontFamily: 'var(--fx-font-mono)' }}>{hex}</span></span>
      </button>
      {open && (
        <div style={{
          position: 'absolute', zIndex: 40, top: 'calc(var(--fx-control-h) + 4px)', left: 0,
          background: 'var(--md-sys-color-surface-container-lowest)', border: 'var(--fx-border)',
          borderRadius: 'var(--fx-radius-menu)', boxShadow: 'var(--fx-shadow-popover)', padding: 10, width: 200,
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 8 }}>
            {PALETTE.map((c) => {
              const sel = value && value.toLowerCase() === c.toLowerCase();
              return (
                <button key={c} type="button" title={c.toUpperCase()}
                  onClick={() => { onChange && onChange(c); setOpen(false); }}
                  style={{
                    width: 24, height: 24, padding: 0, borderRadius: 4, cursor: 'pointer', background: c,
                    border: sel ? '2px solid var(--md-sys-color-primary)' : '1px solid var(--md-sys-color-outline)',
                  }} />
              );
            })}
          </div>
          <button type="button" onClick={() => { onChange && onChange(null); setOpen(false); }}
            style={{
              marginTop: 10, width: '100%', display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'center',
              height: 28, borderRadius: 4, cursor: 'pointer', border: 'var(--fx-border)',
              background: 'var(--fx-control-bg)', font: 'inherit', fontSize: 12, color: 'var(--md-sys-color-on-surface-variant)',
            }}>
            <FxIcon name="format_color_reset" size={16} /> No color
          </button>
        </div>
      )}
    </div>
  );
}
