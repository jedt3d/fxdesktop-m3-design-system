import React from 'react';

/**
 * FxTabPanel — visible tabbed container comparable to Xojo DesktopTabPanel.
 * Controlled by selectedIndex. tabs: string[]; children: one node per tab.
 * Underline indicator in brand blue on the selected tab.
 */
export function FxTabPanel({ tabs = [], children, selectedIndex = 0, onChange, style = {}, ...rest }) {
  const kids = React.Children.toArray(children);
  return (
    <div style={{ fontFamily: 'var(--md-sys-typescale-font-plain)', ...style }} {...rest}>
      <div style={{ display: 'flex', borderBottom: '1px solid var(--md-sys-color-outline-variant)', overflowX: 'auto' }}>
        {tabs.map((t, i) => {
          const sel = i === selectedIndex;
          return (
            <button key={i} type="button" onClick={() => onChange && onChange(i)}
              style={{
                position: 'relative', padding: '8px 14px 7px', border: 'none', background: 'transparent',
                cursor: 'pointer', font: 'inherit', fontSize: 'var(--md-sys-typescale-label-large-size)',
                fontWeight: sel ? 600 : 400, whiteSpace: 'nowrap',
                color: sel ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-on-surface-variant)',
                transition: 'color var(--fx-transition-control)',
              }}
              onMouseEnter={(e) => { if (!sel) e.currentTarget.style.color = 'var(--md-sys-color-on-surface)'; }}
              onMouseLeave={(e) => { if (!sel) e.currentTarget.style.color = 'var(--md-sys-color-on-surface-variant)'; }}
            >
              {t}
              <span style={{
                position: 'absolute', left: 12, right: 12, bottom: -1, height: 2, borderRadius: 1,
                background: sel ? 'var(--md-sys-color-primary)' : 'transparent',
              }} />
            </button>
          );
        })}
      </div>
      <div style={{ paddingTop: 12 }}>{kids[selectedIndex]}</div>
    </div>
  );
}
