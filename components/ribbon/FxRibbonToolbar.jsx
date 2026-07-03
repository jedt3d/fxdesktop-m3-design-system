import React from 'react';
import { FxIcon } from '../core/FxIcon.jsx';
import { FxRibbonIconView } from './FxRibbonIconView.jsx';
import { explorerRibbon } from './samples.js';

const TOOLTIP = {
  position: 'absolute', top: 'calc(100% + 5px)', left: '50%', transform: 'translateX(-50%)',
  background: 'var(--fx-keytip-bg)', color: 'var(--fx-keytip-fg)', padding: '4px 8px',
  borderRadius: 4, fontSize: 11, lineHeight: '14px', whiteSpace: 'nowrap', zIndex: 70,
  pointerEvents: 'none', boxShadow: 'var(--fx-shadow-popover)',
};

function useMenu() {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!open) return;
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, [open]);
  return { open, setOpen, ref };
}

function RibbonMenu({ items, onEvent, onClose, anchorRef }) {
  const ref = React.useRef(null);
  const [pos, setPos] = React.useState({ top: 0, left: 0, ready: false });
  React.useLayoutEffect(() => {
    const a = anchorRef.current, m = ref.current;
    if (!a || !m) return;
    const ar = a.getBoundingClientRect();
    const mr = m.getBoundingClientRect();
    let left = ar.left;
    if (left + mr.width > window.innerWidth - 8) left = Math.max(8, ar.right - mr.width);
    let top = ar.bottom + 3;
    if (top + mr.height > window.innerHeight - 8) top = Math.max(8, ar.top - mr.height - 3);
    setPos({ top, left, ready: true });
  }, []);
  return (
    <div ref={ref} style={{
      position: 'fixed', zIndex: 1000, top: pos.top, left: pos.left, minWidth: 180,
      visibility: pos.ready ? 'visible' : 'hidden',
      background: 'var(--md-sys-color-surface-container-lowest)', border: 'var(--fx-border)',
      borderRadius: 'var(--fx-radius-menu)', boxShadow: 'var(--fx-shadow-popover)', padding: 4,
      fontFamily: 'var(--md-sys-typescale-font-plain)',
    }}>
      {items.map((mi, i) => (
        <div key={i}
          onClick={(e) => { e.stopPropagation(); onEvent && onEvent(mi.tag); onClose(); }}
          style={{ padding: '6px 10px', fontSize: 12.5, borderRadius: 4, cursor: 'pointer', whiteSpace: 'nowrap', color: 'var(--md-sys-color-on-surface)' }}
          onMouseEnter={(e) => e.currentTarget.style.background = 'var(--fx-state-hover)'}
          onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
          {mi.caption}
        </div>
      ))}
    </div>
  );
}

function LargeCommand({ item, onEvent }) {
  const [h, setH] = React.useState(false);
  const { open, setOpen, ref } = useMenu();
  const btnRef = React.useRef(null);
  const hasMenu = (item.dropdown || item.split) && item.menuItems && item.menuItems.length;
  const full = (item.caption || '').replace(/\n/g, ' ');
  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button type="button" title={full} ref={btnRef}
        onClick={() => { if (hasMenu) setOpen((o) => !o); else onEvent && onEvent(item.tag); }}
        onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
        style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', gap: 5,
          width: 62, minHeight: 74, padding: '6px 4px 4px', border: 'none', borderRadius: 'var(--fx-radius-ribbon)',
          background: (h || open) ? 'var(--fx-state-hover)' : 'transparent', cursor: 'pointer',
          fontFamily: 'var(--md-sys-typescale-font-plain)', color: 'var(--md-sys-color-on-surface)',
        }}>
        <FxRibbonIconView iconKey={item.icon} size={32} color="var(--md-sys-color-primary)" />
        <span style={{
          fontSize: 11, lineHeight: '13px', textAlign: 'center', whiteSpace: 'pre-line',
          height: 26, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
        }}>{item.caption}</span>
        {(item.dropdown || item.split) && <FxIcon name="arrow_drop_down" size={16} color="var(--md-sys-color-on-surface-variant)" style={{ marginTop: -3 }} />}
        {h && !open && <span style={TOOLTIP}>{full}</span>}
      </button>
      {open && hasMenu && <RibbonMenu items={item.menuItems} onEvent={onEvent} onClose={() => setOpen(false)} anchorRef={btnRef} />}
    </div>
  );
}

function SmallCommand({ item, onEvent }) {
  const [h, setH] = React.useState(false);
  const { open, setOpen, ref } = useMenu();
  const btnRef = React.useRef(null);
  const hasMenu = (item.dropdown || item.split) && item.menuItems && item.menuItems.length;
  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button type="button" title={item.caption} ref={btnRef}
        onClick={() => { if (hasMenu) setOpen((o) => !o); else onEvent && onEvent(item.tag); }}
        onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
        style={{
          display: 'flex', alignItems: 'center', gap: 6, height: 22, padding: '0 6px', width: '100%',
          border: 'none', borderRadius: 'var(--fx-radius-ribbon)', background: (h || open) ? 'var(--fx-state-hover)' : 'transparent',
          cursor: 'pointer', fontFamily: 'var(--md-sys-typescale-font-plain)', color: 'var(--md-sys-color-on-surface)',
          fontSize: 12, textAlign: 'left', whiteSpace: 'nowrap',
        }}>
        <FxRibbonIconView iconKey={item.icon} size={16} color="var(--md-sys-color-on-surface-variant)" />
        <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.caption}</span>
        {(item.dropdown || item.split) && <FxIcon name="arrow_drop_down" size={14} color="var(--md-sys-color-on-surface-variant)" />}
        {h && !open && <span style={{ ...TOOLTIP, left: 8, transform: 'none' }}>{item.caption}</span>}
      </button>
      {open && hasMenu && <RibbonMenu items={item.menuItems} onEvent={onEvent} onClose={() => setOpen(false)} anchorRef={btnRef} />}
    </div>
  );
}

function buildColumns(items) {
  const cols = [];
  let cur = [];
  for (const it of items) {
    if (it.kind === 'columnBreak') { if (cur.length) cols.push(cur); cur = []; continue; }
    if (it.kind === 'large') { if (cur.length) { cols.push(cur); cur = []; } cols.push([it]); continue; }
    cur.push(it);
    if (cur.length === 3) { cols.push(cur); cur = []; }
  }
  if (cur.length) cols.push(cur);
  return cols;
}

function Group({ group, onEvent, last }) {
  const cols = buildColumns(group.items);
  return (
    <div style={{ display: 'flex', alignItems: 'stretch' }}>
      <div style={{ display: 'flex', flexDirection: 'column', padding: '4px 6px 2px' }}>
        <div style={{ flex: 1, display: 'flex', alignItems: 'flex-start', gap: 2 }}>
          {cols.map((col, ci) => (
            <div key={ci} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 1, height: 74 }}>
              {col.map((it, ii) => it.kind === 'large'
                ? <LargeCommand key={ii} item={it} onEvent={onEvent} />
                : <SmallCommand key={ii} item={it} onEvent={onEvent} />)}
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', fontSize: 10.5, color: 'var(--md-sys-color-on-surface-variant)', paddingTop: 2, minHeight: 14 }}>
          {group.caption}
        </div>
      </div>
      {!last && <div style={{ width: 1, background: 'var(--fx-ribbon-divider)', margin: '4px 0' }} />}
    </div>
  );
}

/**
 * FxRibbonToolbar — Flutter-native Office/Explorer-style ribbon comparable to
 * FxRibbonToolbar. Application button + tab strip + flat command band with
 * large/medium/small commands, split/dropdown affordances, column breaks, and
 * divider-separated groups. Data-driven via `definition`.
 */
export function FxRibbonToolbar({
  definition = explorerRibbon,
  activeTabIndex = 0,
  collapsed = false,
  onEvent,
  onTabChange,
  style = {},
  ...rest
}) {
  const [tab, setTab] = React.useState(activeTabIndex);
  React.useEffect(() => setTab(activeTabIndex), [activeTabIndex]);
  const activeTab = definition.tabs[tab] || definition.tabs[0];

  return (
    <div style={{
      background: 'var(--fx-ribbon-bg)', border: '1px solid var(--md-sys-color-outline-variant)',
      borderRadius: 'var(--fx-radius-control)', overflow: 'visible', position: 'relative',
      fontFamily: 'var(--md-sys-typescale-font-plain)', ...style,
    }} {...rest}>
      {/* Tab strip */}
      <div style={{ display: 'flex', alignItems: 'stretch', height: 'var(--fx-ribbon-tabstrip-h)', background: 'var(--fx-ribbon-tabstrip-bg)', borderTopLeftRadius: 'var(--fx-radius-control)', borderTopRightRadius: 'var(--fx-radius-control)', overflow: 'hidden' }}>
        <button type="button" onClick={() => onEvent && onEvent('application.menu')}
          style={{
            padding: '0 14px', border: 'none', background: 'var(--md-sys-color-primary)', color: 'var(--md-sys-color-on-primary)',
            fontSize: 12, fontWeight: 600, cursor: 'pointer', letterSpacing: '.2px',
          }}>{definition.applicationButtonLabel || 'File'}</button>
        {definition.tabs.map((t, i) => {
          const sel = i === tab;
          return (
            <button key={i} type="button" onClick={() => { setTab(i); onTabChange && onTabChange(i); }}
              style={{
                padding: '0 14px', border: 'none', cursor: 'pointer', fontSize: 12,
                fontWeight: sel ? 600 : 400, background: sel ? 'var(--fx-ribbon-bg)' : 'transparent',
                color: sel ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-on-surface)',
                borderBottom: sel ? '2px solid var(--md-sys-color-primary)' : '2px solid transparent',
              }}>{t.caption}</button>
          );
        })}
      </div>
      {/* Command band */}
      {!collapsed && (
        <div style={{ display: 'flex', alignItems: 'stretch', minHeight: 92, background: 'var(--fx-ribbon-bg)', borderBottomLeftRadius: 'var(--fx-radius-control)', borderBottomRightRadius: 'var(--fx-radius-control)' }}>
          {activeTab.groups.map((g, gi) => (
            <Group key={gi} group={g} onEvent={onEvent} last={gi === activeTab.groups.length - 1} />
          ))}
        </div>
      )}
    </div>
  );
}
