import React from 'react';
import { FxIcon } from '../core/FxIcon.jsx';
import { FxRibbonIconView } from './FxRibbonIconView.jsx';
import { explorerRibbon } from './samples.js';
// build: phase5-ribbon12

const TOOLTIP = {
  position: 'absolute', top: 'calc(100% + 5px)', left: '50%', transform: 'translateX(-50%)',
  background: 'var(--fx-keytip-bg)', color: 'var(--fx-keytip-fg)', padding: '4px 8px',
  borderRadius: 4, fontSize: 11, lineHeight: '14px', whiteSpace: 'nowrap', zIndex: 70,
  pointerEvents: 'none', boxShadow: 'var(--fx-shadow-popover)',
};
const KEYTIP = {
  position: 'absolute', bottom: 2, right: 2, background: 'var(--fx-keytip-bg)', color: 'var(--fx-keytip-fg)',
  fontFamily: 'var(--fx-font-mono)', fontSize: 9, lineHeight: '12px', padding: '0 3px', borderRadius: 2, zIndex: 5,
};

// item kind helpers (supports the 12 FxRibbonItemType values + legacy dropdown/split flags)
const menuKinds = ['dropdown', 'splitbutton', 'mediumdropdown', 'mediumsplitbutton', 'gallery'];
const splitKinds = ['splitbutton', 'mediumsplitbutton'];
const kindOf = (it) => (it.kind || 'small').toLowerCase();
const hasMenu = (it) => menuKinds.includes(kindOf(it)) || it.dropdown || it.split;
const isSplit = (it) => splitKinds.includes(kindOf(it)) || it.split;
const isMedium = (it) => kindOf(it).startsWith('medium') || kindOf(it) === 'medium';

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
    const ar = a.getBoundingClientRect(), mr = m.getBoundingClientRect();
    let left = ar.left; if (left + mr.width > window.innerWidth - 8) left = Math.max(8, ar.right - mr.width);
    let top = ar.bottom + 3; if (top + mr.height > window.innerHeight - 8) top = Math.max(8, ar.top - mr.height - 3);
    setPos({ top, left, ready: true });
  }, []);
  const list = items && items.length ? items : [{ caption: 'No menu items', tag: '', _empty: true }];
  return (
    <div ref={ref} style={{ position: 'fixed', zIndex: 1000, top: pos.top, left: pos.left, minWidth: 180, visibility: pos.ready ? 'visible' : 'hidden', background: 'var(--md-sys-color-surface-container-lowest)', border: 'var(--fx-border)', borderRadius: 'var(--fx-radius-menu)', boxShadow: 'var(--fx-shadow-popover)', padding: 4, fontFamily: 'var(--md-sys-typescale-font-plain)' }}>
      {list.map((mi, i) => mi.separator ? (
        <div key={i} style={{ height: 1, background: 'var(--fx-ribbon-divider)', margin: '4px 6px' }} />
      ) : (
        <div key={i} onClick={(e) => { if (mi._empty) return; e.stopPropagation(); onEvent && onEvent(mi.tag); onClose(); }}
          style={{ padding: '6px 10px', fontSize: 12.5, borderRadius: 4, cursor: mi._empty ? 'default' : 'pointer', whiteSpace: 'nowrap', color: mi._empty ? 'var(--md-sys-color-on-surface-variant)' : 'var(--md-sys-color-on-surface)' }}
          onMouseEnter={(e) => { if (!mi._empty) e.currentTarget.style.background = 'var(--fx-state-hover)'; }}
          onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
          {mi.caption}
        </div>
      ))}
    </div>
  );
}

function LargeCommand({ item, onEvent, showKeyTips }) {
  const [h, setH] = React.useState(false);
  const { open, setOpen, ref } = useMenu();
  const btnRef = React.useRef(null);
  const menu = hasMenu(item);
  const full = (item.caption || '').replace(/\n/g, ' ');
  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button type="button" title={full} ref={btnRef}
        onClick={() => { if (menu) setOpen((o) => !o); else onEvent && onEvent(item.tag); }}
        onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', gap: 5, width: 64, minHeight: 74, padding: '6px 4px 4px', border: 'none', borderRadius: 'var(--fx-radius-ribbon)', background: (h || open) ? 'var(--fx-state-hover)' : 'transparent', cursor: 'pointer', fontFamily: 'var(--md-sys-typescale-font-plain)', color: 'var(--md-sys-color-on-surface)', position: 'relative' }}>
        <FxRibbonIconView iconKey={item.icon} size={32} color="var(--md-sys-color-primary)" />
        <span style={{ fontSize: 11, lineHeight: '13px', textAlign: 'center', whiteSpace: 'pre-line', height: 26, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>{item.caption}</span>
        {menu && <FxIcon name="arrow_drop_down" size={16} color="var(--md-sys-color-on-surface-variant)" style={{ marginTop: -3 }} />}
        {showKeyTips && item.keyTip && <span style={KEYTIP}>{item.keyTip}</span>}
        {h && !open && <span style={TOOLTIP}>{item.tooltip || full}</span>}
      </button>
      {open && menu && <RibbonMenu items={item.menuItems} onEvent={onEvent} onClose={() => setOpen(false)} anchorRef={btnRef} />}
    </div>
  );
}

// Small / medium / dropdown / split / toggle / checkbox
function RowCommand({ item, onEvent, showKeyTips }) {
  const [h, setH] = React.useState(false);
  const { open, setOpen, ref } = useMenu();
  const bodyRef = React.useRef(null);
  const kind = kindOf(item);
  const menu = hasMenu(item);
  const split = isSplit(item);
  const toggle = kind === 'toggle';
  const checkbox = kind === 'checkbox';
  const [on, setOn] = React.useState(!!item.active);
  const active = toggle || checkbox ? on : false;
  const iconSize = isMedium(item) ? 18 : 16;
  const h1 = isMedium(item) ? 24 : 22;

  const fire = () => {
    if (toggle || checkbox) { setOn((v) => !v); onEvent && onEvent(item.tag); }
    else if (menu && !split) setOpen((o) => !o);
    else onEvent && onEvent(item.tag);
  };
  return (
    <div ref={ref} style={{ position: 'relative', display: 'flex', width: '100%' }}>
      <button type="button" title={item.caption} ref={bodyRef} onClick={fire}
        onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
        style={{ display: 'flex', alignItems: 'center', gap: 6, height: h1, padding: '0 6px', flex: 1, minWidth: 0, border: 'none', borderRadius: 'var(--fx-radius-ribbon)', background: active ? 'var(--fx-state-selected)' : (h || open) ? 'var(--fx-state-hover)' : 'transparent', cursor: 'pointer', fontFamily: 'var(--md-sys-typescale-font-plain)', color: 'var(--md-sys-color-on-surface)', fontSize: 12, textAlign: 'left', whiteSpace: 'nowrap', position: 'relative' }}>
        {checkbox
          ? <FxIcon name={active ? 'check_box' : 'check_box_outline_blank'} size={16} color={active ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-on-surface-variant)'} />
          : <FxRibbonIconView iconKey={item.icon} size={iconSize} color={active ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-on-surface-variant)'} />}
        <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.caption}</span>
        {menu && !split && <FxIcon name="arrow_drop_down" size={14} color="var(--md-sys-color-on-surface-variant)" />}
        {showKeyTips && item.keyTip && <span style={{ ...KEYTIP, position: 'static', marginLeft: 4 }}>{item.keyTip}</span>}
        {h && !open && <span style={{ ...TOOLTIP, left: 8, transform: 'none' }}>{item.tooltip || item.caption}</span>}
      </button>
      {menu && split && (
        <button type="button" title="Open menu" onClick={() => setOpen((o) => !o)}
          style={{ display: 'flex', alignItems: 'center', height: h1, padding: '0 2px', border: 'none', borderLeft: '1px solid var(--fx-ribbon-divider)', borderRadius: 'var(--fx-radius-ribbon)', background: open ? 'var(--fx-state-hover)' : 'transparent', cursor: 'pointer' }}>
          <FxIcon name="arrow_drop_down" size={14} color="var(--md-sys-color-on-surface-variant)" />
        </button>
      )}
      {open && menu && <RibbonMenu items={item.menuItems} onEvent={onEvent} onClose={() => setOpen(false)} anchorRef={bodyRef} />}
    </div>
  );
}

function Gallery({ item, onEvent }) {
  const [sel, setSel] = React.useState(item.selectedTag);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 74, justifyContent: 'center', padding: '0 4px' }}>
      <div style={{ display: 'flex', gap: 4, alignItems: 'center', border: 'var(--fx-border)', borderRadius: 'var(--fx-radius-ribbon)', padding: 4, background: 'var(--md-sys-color-surface-container-lowest)', maxWidth: 220, overflowX: 'auto' }}>
        {(item.items || []).map((g, i) => (
          <button key={i} type="button" title={g.caption} onClick={() => { setSel(g.tag); onEvent && onEvent(g.tag); }}
            style={{ flex: 'none', width: 40, height: 46, border: sel === g.tag ? '2px solid var(--md-sys-color-primary)' : 'var(--fx-border)', borderRadius: 4, background: g.color || 'var(--md-sys-color-surface-container)', cursor: 'pointer', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', padding: 2, fontSize: 9, color: 'var(--md-sys-color-on-surface-variant)' }}>
            {g.caption}
          </button>
        ))}
      </div>
    </div>
  );
}

function layoutGroup(items) {
  const cols = [];
  let cur = [];
  const flush = () => { if (cur.length) { cols.push({ type: 'stack', items: cur }); cur = []; } };
  for (const it of items) {
    const k = kindOf(it);
    if (k === 'columnbreak') { flush(); continue; }
    if (k === 'separator') { flush(); cols.push({ type: 'separator' }); continue; }
    if (k === 'large') { flush(); cols.push({ type: 'large', item: it }); continue; }
    if (k === 'gallery') { flush(); cols.push({ type: 'gallery', item: it }); continue; }
    cur.push(it);
    if (cur.length === 3) flush();
  }
  flush();
  return cols;
}

function Group({ group, onEvent, last, showKeyTips }) {
  const cols = layoutGroup(group.items);
  return (
    <div style={{ display: 'flex', alignItems: 'stretch' }}>
      <div style={{ display: 'flex', flexDirection: 'column', padding: '4px 6px 2px' }}>
        <div style={{ flex: 1, display: 'flex', alignItems: 'flex-start', gap: 2 }}>
          {cols.map((col, ci) => {
            if (col.type === 'separator') return <div key={ci} style={{ width: 1, alignSelf: 'stretch', background: 'var(--fx-ribbon-divider)', margin: '4px 4px' }} />;
            if (col.type === 'large') return <LargeCommand key={ci} item={col.item} onEvent={onEvent} showKeyTips={showKeyTips} />;
            if (col.type === 'gallery') return <Gallery key={ci} item={col.item} onEvent={onEvent} />;
            return (
              <div key={ci} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 1, height: 74, minWidth: 96 }}>
                {col.items.map((it, ii) => <RowCommand key={ii} item={it} onEvent={onEvent} showKeyTips={showKeyTips} />)}
              </div>
            );
          })}
        </div>
        <div style={{ textAlign: 'center', fontSize: 10.5, color: 'var(--md-sys-color-on-surface-variant)', paddingTop: 2, minHeight: 14 }}>{group.caption}</div>
      </div>
      {!last && <div style={{ width: 1, background: 'var(--fx-ribbon-divider)', margin: '4px 0' }} />}
    </div>
  );
}

/**
 * FxRibbonToolbar — Office/Explorer-style ribbon (FxRibbonToolbar). Application
 * button + tab strip (incl. contextual tabs with accent color) + flat command band
 * with all 12 item types: large / medium / small / dropdown / split / medium
 * dropdown+split / gallery / toggle / checkbox / separator / column-break.
 * Optional keytips. Data-driven via `definition`; collapsible band.
 */
export function FxRibbonToolbar({
  definition = explorerRibbon,
  activeTabIndex = 0,
  collapsed = false,
  showKeyTips = false,
  onEvent,
  onTabChange,
  style = {},
  ...rest
}) {
  const [tab, setTab] = React.useState(activeTabIndex);
  React.useEffect(() => setTab(activeTabIndex), [activeTabIndex]);
  const activeTab = definition.tabs[tab] || definition.tabs[0];
  const accent = activeTab && activeTab.accentColor;

  return (
    <div style={{ background: 'var(--fx-ribbon-bg)', border: '1px solid var(--md-sys-color-outline-variant)', borderRadius: 'var(--fx-radius-control)', overflow: 'visible', position: 'relative', fontFamily: 'var(--md-sys-typescale-font-plain)', ...style }} {...rest}>
      {/* Tab strip */}
      <div style={{ display: 'flex', alignItems: 'stretch', height: 'var(--fx-ribbon-tabstrip-h)', background: 'var(--fx-ribbon-tabstrip-bg)', borderTopLeftRadius: 'var(--fx-radius-control)', borderTopRightRadius: 'var(--fx-radius-control)', overflow: 'hidden' }}>
        <button type="button" onClick={() => onEvent && onEvent('application.menu')}
          style={{ padding: '0 14px', border: 'none', background: 'var(--md-sys-color-primary)', color: 'var(--md-sys-color-on-primary)', fontSize: 12, fontWeight: 600, cursor: 'pointer', letterSpacing: '.2px' }}>
          {definition.applicationButtonLabel || 'File'}
        </button>
        {definition.tabs.map((t, i) => {
          const sel = i === tab;
          const acc = t.accentColor;
          return (
            <div key={i} style={{ position: 'relative', display: 'flex', flexDirection: 'column' }}>
              {t.contextual && <div style={{ height: 3, background: acc || 'var(--md-sys-color-tertiary)' }} />}
              <button type="button" onClick={() => { setTab(i); onTabChange && onTabChange(i); }}
                style={{ flex: 1, padding: '0 14px', border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: sel ? 600 : 400, background: sel ? 'var(--fx-ribbon-bg)' : 'transparent', color: sel ? (acc || 'var(--md-sys-color-primary)') : (t.contextual ? (acc || 'var(--md-sys-color-tertiary)') : 'var(--md-sys-color-on-surface)'), borderBottom: sel ? `2px solid ${acc || 'var(--md-sys-color-primary)'}` : '2px solid transparent', position: 'relative' }}>
                {t.caption}
                {showKeyTips && t.keyTip && <span style={{ ...KEYTIP, bottom: 1 }}>{t.keyTip}</span>}
              </button>
            </div>
          );
        })}
      </div>
      {/* Command band */}
      {!collapsed && (
        <div style={{ display: 'flex', alignItems: 'stretch', minHeight: 92, background: 'var(--fx-ribbon-bg)', borderBottom: accent ? `2px solid ${accent}` : 'none', borderBottomLeftRadius: 'var(--fx-radius-control)', borderBottomRightRadius: 'var(--fx-radius-control)' }}>
          {activeTab.groups.map((g, gi) => (
            <Group key={gi} group={g} onEvent={onEvent} last={gi === activeTab.groups.length - 1} showKeyTips={showKeyTips} />
          ))}
        </div>
      )}
    </div>
  );
}
