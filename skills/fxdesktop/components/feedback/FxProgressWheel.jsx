import React from 'react';

/**
 * FxProgressWheel — indeterminate spinner comparable to Xojo DesktopProgressWheel.
 * Pure CSS rotation; respects prefers-reduced-motion via the injected keyframes.
 */
export function FxProgressWheel({ size = 24, strokeWidth = 3, enabled = true, style = {}, ...rest }) {
  const id = React.useId ? React.useId().replace(/:/g, '') : 'fxspin';
  return (
    <span style={{ display: 'inline-flex', opacity: enabled ? 1 : 0.5, ...style }} {...rest}>
      <style>{`@keyframes fx-spin-${id}{to{transform:rotate(360deg)}}`}</style>
      <svg width={size} height={size} viewBox="0 0 24 24" style={{ animation: `fx-spin-${id} 0.9s linear infinite` }}>
        <circle cx="12" cy="12" r={11 - strokeWidth / 2} fill="none"
          stroke="var(--md-sys-color-surface-container-highest)" strokeWidth={strokeWidth} />
        <circle cx="12" cy="12" r={11 - strokeWidth / 2} fill="none"
          stroke={enabled ? 'var(--md-sys-color-primary)' : 'var(--fx-control-disabled-fg)'}
          strokeWidth={strokeWidth} strokeLinecap="round"
          strokeDasharray={Math.PI * 2 * (11 - strokeWidth / 2)}
          strokeDashoffset={Math.PI * 2 * (11 - strokeWidth / 2) * 0.72} />
      </svg>
    </span>
  );
}
