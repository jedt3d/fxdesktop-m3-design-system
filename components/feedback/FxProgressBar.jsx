import React from 'react';

/**
 * FxProgressBar — determinate progress indicator comparable to Xojo
 * DesktopProgressBar. 14px tall, primary fill on a tonal track.
 */
export function FxProgressBar({ value = 0, min = 0, max = 100, enabled = true, style = {}, ...rest }) {
  const pct = max <= min ? 0 : Math.max(0, Math.min(1, (value - min) / (max - min)));
  return (
    <div
      role="progressbar"
      aria-valuenow={Math.round(pct * 100)}
      style={{
        height: 14, width: '100%', borderRadius: 'var(--fx-radius-control)', overflow: 'hidden',
        background: enabled ? 'var(--md-sys-color-surface-container-highest)' : 'var(--fx-control-disabled-bg)',
        ...style,
      }}
      {...rest}
    >
      <div style={{
        width: (pct * 100) + '%', height: '100%',
        background: enabled ? 'var(--md-sys-color-primary)' : 'var(--fx-control-disabled-fg)',
        transition: 'width var(--fx-transition-overlay)',
      }} />
    </div>
  );
}
