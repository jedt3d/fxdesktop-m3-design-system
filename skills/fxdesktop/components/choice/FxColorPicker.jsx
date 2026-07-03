import React from 'react';
import { FxIcon } from '../core/FxIcon.jsx';
// build: phase5-hsv

const PALETTE = ['#000000','#4b5563','#ffffff','#ef4444','#f97316','#eab308','#22c55e','#06b6d4','#3b82f6','#8b5cf6','#ec4899','#a855f7'];

/* ---- HSV / hex helpers ---- */
function hsvToRgb(h, s, v) {
  h = (h % 360 + 360) % 360; s = Math.max(0, Math.min(1, s)); v = Math.max(0, Math.min(1, v));
  const c = v * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = v - c;
  let r = 0, g = 0, b = 0;
  if (h < 60) [r, g, b] = [c, x, 0]; else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x]; else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c]; else [r, g, b] = [c, 0, x];
  return { r: Math.round((r + m) * 255), g: Math.round((g + m) * 255), b: Math.round((b + m) * 255) };
}
function rgbToHsv(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  let h = 0;
  if (d) { if (max === r) h = ((g - b) / d) % 6; else if (max === g) h = (b - r) / d + 2; else h = (r - g) / d + 4; h *= 60; if (h < 0) h += 360; }
  return { h, s: max ? d / max : 0, v: max };
}
const toHex = (n) => n.toString(16).padStart(2, '0');
const rgbHex = ({ r, g, b }) => `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
function parseHex(s) { const m = /^#?([0-9a-f]{6})$/i.exec(s.trim()); if (!m) return null; const n = parseInt(m[1], 16); return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 }; }

function ColorSlider({ label, value, min, max, onChange, gradient }) {
  const pct = max === 1 ? Math.round(value * 100) : Math.round(value);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
      <span style={{ width: 74, fontSize: 12, color: 'var(--md-sys-color-on-surface-variant)' }}>{label}</span>
      <input type="range" min={min} max={max} step={max === 1 ? 0.01 : 1} value={value} onChange={(e) => onChange(Number(e.target.value))}
        style={{ flex: 1, accentColor: 'var(--md-sys-color-primary)', background: gradient, height: 4, borderRadius: 2 }} />
      <span style={{ width: 34, textAlign: 'right', fontFamily: 'var(--fx-font-mono)', fontSize: 11, color: 'var(--md-sys-color-on-surface-variant)' }}>{pct}</span>
    </div>
  );
}

/**
 * FxColorPicker — nullable color selector (Xojo DesktopColorPicker). Compact swatch
 * button opens a full dialog: palette + Hue/Saturation/Value sliders + validated
 * RGB hex input + preview + No color / Cancel / Apply.
 */
export function FxColorPicker({ label, value = null, enabled = true, onChange, onCommit, style = {}, ...rest }) {
  const [open, setOpen] = React.useState(false);
  const [hsv, setHsv] = React.useState({ h: 217, s: 0.84, v: 0.92 });
  const [hex, setHex] = React.useState(value || '#3B82F6');
  const [hexErr, setHexErr] = React.useState(false);
  const disabled = !enabled;

  const openDialog = () => {
    const rgb = parseHex(value || '#3B82F6');
    if (rgb) { setHsv(rgbToHsv(rgb.r, rgb.g, rgb.b)); setHex(rgbHex(rgb)); }
    setHexErr(false); setOpen(true);
  };
  const cur = rgbHex(hsvToRgb(hsv.h, hsv.s, hsv.v));
  const setFromHsv = (next) => { setHsv(next); setHex(rgbHex(hsvToRgb(next.h, next.s, next.v))); setHexErr(false); };
  const setFromHex = (s) => { setHex(s); const rgb = parseHex(s); if (rgb) { setHsv(rgbToHsv(rgb.r, rgb.g, rgb.b)); setHexErr(false); } else setHexErr(true); };
  const apply = (c) => { onChange && onChange(c); if (c !== value) onCommit && onCommit(c); setOpen(false); };

  const swHex = value ? value.toUpperCase() : 'No color';

  return (
    <div style={{ position: 'relative', display: 'inline-block', fontFamily: 'var(--md-sys-typescale-font-plain)', ...style }} {...rest}>
      <button type="button" disabled={disabled} onClick={openDialog}
        style={{ display: 'inline-flex', alignItems: 'center', gap: 8, height: 'var(--fx-control-h)', padding: '0 10px', background: 'var(--fx-control-bg)', border: '1px solid var(--md-sys-color-outline)', borderRadius: 'var(--fx-radius-control)', cursor: disabled ? 'default' : 'pointer', font: 'inherit', fontSize: 'var(--md-sys-typescale-body-small-size)', color: disabled ? 'var(--fx-control-disabled-fg)' : 'var(--md-sys-color-on-surface)', outline: 'none' }}>
        <span style={{ width: 16, height: 16, borderRadius: 'var(--fx-radius-swatch)', border: '1px solid var(--md-sys-color-outline)', background: value || 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {!value && <FxIcon name="close" size={12} color="var(--md-sys-color-outline)" />}
        </span>
        <span>{label}: <span style={{ fontFamily: 'var(--fx-font-mono)' }}>{swHex}</span></span>
      </button>

      {open && (
        <div onClick={() => setOpen(false)} style={{ position: 'fixed', inset: 0, background: 'color-mix(in srgb, var(--md-sys-color-scrim) 32%, transparent)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ width: 380, background: 'var(--md-sys-color-surface-container-lowest)', borderRadius: 'var(--fx-radius-card)', boxShadow: 'var(--fx-shadow-dialog)', padding: 18, border: 'var(--fx-border)' }}>
            <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 14 }}>{label}</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
              {PALETTE.map((c) => (
                <button key={c} type="button" title={c.toUpperCase()} onClick={() => { const rgb = parseHex(c); setHsv(rgbToHsv(rgb.r, rgb.g, rgb.b)); setHex(c.toUpperCase()); setHexErr(false); }}
                  style={{ width: 26, height: 26, padding: 0, borderRadius: 4, cursor: 'pointer', background: c, border: cur.toLowerCase() === c.toLowerCase() ? '2px solid var(--md-sys-color-primary)' : '1px solid var(--md-sys-color-outline)' }} />
              ))}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <span style={{ width: 40, height: 40, borderRadius: 6, border: 'var(--fx-border)', background: cur }} />
              <span style={{ fontFamily: 'var(--fx-font-mono)', fontSize: 13 }}>Preview: {cur}</span>
            </div>
            <ColorSlider label="Hue" value={hsv.h} min={0} max={360} onChange={(h) => setFromHsv({ ...hsv, h })} gradient="linear-gradient(90deg,red,#ff0,#0f0,#0ff,#00f,#f0f,red)" />
            <ColorSlider label="Saturation" value={hsv.s} min={0} max={1} onChange={(s) => setFromHsv({ ...hsv, s })} />
            <ColorSlider label="Value" value={hsv.v} min={0} max={1} onChange={(v) => setFromHsv({ ...hsv, v })} />
            <div style={{ marginTop: 6 }}>
              <div style={{ fontSize: 10.5, textTransform: 'uppercase', letterSpacing: '.4px', color: 'var(--md-sys-color-on-surface-variant)', marginBottom: 3 }}>RGB #RRGGBB</div>
              <input value={hex} onChange={(e) => setFromHex(e.target.value)}
                style={{ width: 130, height: 30, padding: '0 8px', fontFamily: 'var(--fx-font-mono)', fontSize: 13, borderRadius: 'var(--fx-radius-control)', border: `1px solid ${hexErr ? 'var(--md-sys-color-error)' : 'var(--md-sys-color-outline)'}`, background: 'var(--fx-control-bg)', color: 'var(--md-sys-color-on-surface)', outline: 'none' }} />
              {hexErr && <span style={{ fontSize: 11, color: 'var(--md-sys-color-error)', marginLeft: 8 }}>Enter a color as #RRGGBB.</span>}
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 18 }}>
              <button type="button" onClick={() => apply(null)} style={btn('text')}>No color</button>
              <button type="button" onClick={() => setOpen(false)} style={btn('text')}>Cancel</button>
              <button type="button" disabled={hexErr} onClick={() => apply(cur)} style={btn('filled')}>Apply</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function btn(kind) {
  const base = { height: 32, padding: '0 14px', borderRadius: 'var(--fx-radius-control)', font: 'inherit', fontSize: 13, fontWeight: 500, cursor: 'pointer', border: '1px solid transparent' };
  if (kind === 'filled') return { ...base, background: 'var(--md-sys-color-primary)', color: 'var(--md-sys-color-on-primary)' };
  return { ...base, background: 'transparent', color: 'var(--md-sys-color-primary)' };
}
