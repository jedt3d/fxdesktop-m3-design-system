import React from 'react';
import { FxIcon } from '../core/FxIcon.jsx';
import { FxRibbonToolbar } from './FxRibbonToolbar.jsx';
import { FxRibbonIconView } from './FxRibbonIconView.jsx';
import { explorerRibbon } from './samples.js';

function TreeRow({ label, icon, depth, selected, badge, onClick }) {
  const [h, setH] = React.useState(false);
  return (
    <div onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 6, padding: '0 8px', height: 26,
        paddingLeft: 8 + depth * 16, cursor: 'pointer', fontSize: 12.5, borderRadius: 4,
        background: selected ? 'var(--fx-state-selected)' : h ? 'var(--fx-state-hover)' : 'transparent',
        color: selected ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-on-surface)',
        fontWeight: selected ? 600 : 400,
      }}>
      {icon && <FxIcon name={icon} size={15} color={selected ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-on-surface-variant)'} />}
      <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{label || '(untitled)'}</span>
      {badge && <span style={{ fontSize: 10, fontFamily: 'var(--fx-font-mono)', color: 'var(--md-sys-color-on-surface-variant)' }}>{badge}</span>}
    </div>
  );
}

function Field({ label, value, mono }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ fontSize: 10.5, textTransform: 'uppercase', letterSpacing: '.4px', color: 'var(--md-sys-color-on-surface-variant)', marginBottom: 3 }}>{label}</div>
      <div style={{
        height: 28, display: 'flex', alignItems: 'center', padding: '0 8px', borderRadius: 'var(--fx-radius-control)',
        border: 'var(--fx-border)', background: 'var(--fx-control-bg)', fontSize: 12.5,
        fontFamily: mono ? 'var(--fx-font-mono)' : 'inherit', color: 'var(--md-sys-color-on-surface)',
        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
      }}>{value || <span style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>—</span>}</div>
    </div>
  );
}

const panel = {
  border: '1px solid var(--md-sys-color-outline-variant)', borderRadius: 'var(--fx-radius-card)',
  background: 'var(--md-sys-color-surface)', overflow: 'hidden', display: 'flex', flexDirection: 'column',
};
const panelHead = {
  height: 30, display: 'flex', alignItems: 'center', gap: 6, padding: '0 10px', flex: 'none',
  background: 'var(--md-sys-color-surface-container-low)', borderBottom: 'var(--fx-border)',
  fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.4px',
  color: 'var(--md-sys-color-on-surface-variant)',
};

/**
 * FxRibbonDesigner — embeddable visual designer for FxRibbonDefinition, comparable
 * to FxRibbonDesigner. Structure tree + live toolbar preview + inspector + JSON
 * preview. Selecting a tree node drives the inspector and highlights the preview tab.
 */
export function FxRibbonDesigner({ definition = explorerRibbon, style = {}, ...rest }) {
  const [sel, setSel] = React.useState({ type: 'tab', ti: 0 });
  const [lw, setLw] = React.useState(250);
  const [rw, setRw] = React.useState(250);

  const selectedTab = definition.tabs[sel.ti] ?? definition.tabs[0];
  const selectedGroup = sel.gi != null ? selectedTab.groups[sel.gi] : null;
  const selectedItem = sel.ii != null && selectedGroup ? selectedGroup.items[sel.ii] : null;

  const inspector = selectedItem
    ? [['Kind', selectedItem.kind, false], ['Caption', (selectedItem.caption || '').replace(/\n/g, ' '), false], ['Icon key', selectedItem.icon, true], ['Tag', selectedItem.tag, true], ['Key tip', selectedItem.keyTip, true]]
    : selectedGroup
    ? [['Node', 'Group', false], ['Caption', selectedGroup.caption, false], ['Items', String(selectedGroup.items.filter((x) => x.kind !== 'columnBreak').length), true]]
    : [['Node', 'Tab', false], ['Caption', selectedTab.caption, false], ['Key tip', selectedTab.keyTip, true], ['Groups', String(selectedTab.groups.length), true]];

  const json = JSON.stringify(
    selectedItem || selectedGroup || { caption: selectedTab.caption, keyTip: selectedTab.keyTip, groups: selectedTab.groups.map((g) => g.caption) },
    null, 2
  );

  const startResize = (side) => (e) => {
    e.preventDefault();
    const sx = e.clientX;
    const start = side === 'left' ? lw : rw;
    const move = (ev) => {
      const d = ev.clientX - sx;
      const next = Math.max(250, Math.min(520, side === 'left' ? start + d : start - d));
      side === 'left' ? setLw(next) : setRw(next);
    };
    const up = () => { document.removeEventListener('mousemove', move); document.removeEventListener('mouseup', up); document.body.style.cursor = ''; };
    document.addEventListener('mousemove', move); document.addEventListener('mouseup', up);
    document.body.style.cursor = 'col-resize';
  };
  const Resizer = ({ side }) => (
    <div onMouseDown={startResize(side)} style={{ cursor: 'col-resize', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: 3, height: 42, borderRadius: 2, background: 'var(--md-sys-color-outline-variant)' }} />
    </div>
  );

  return (
    <div style={{
      display: 'grid', gridTemplateColumns: `${lw}px 14px minmax(0,1fr) 14px ${rw}px`, gap: 0, height: '100%', minHeight: 360,
      fontFamily: 'var(--md-sys-typescale-font-plain)', background: 'var(--md-sys-color-background)', padding: 12,
      borderRadius: 'var(--fx-radius-card)', ...style,
    }} {...rest}>
      {/* Structure tree */}
      <div style={panel}>
        <div style={panelHead}><FxIcon name="account_tree" size={15} /> Structure</div>
        <div style={{ overflowY: 'auto', padding: 4 }}>
          {definition.tabs.map((t, ti) => (
            <React.Fragment key={ti}>
              <TreeRow label={t.caption} icon="tab" depth={0} selected={sel.type === 'tab' && sel.ti === ti && sel.gi == null}
                onClick={() => setSel({ type: 'tab', ti })} badge={t.keyTip} />
              {sel.ti === ti && t.groups.map((g, gi) => (
                <React.Fragment key={gi}>
                  <TreeRow label={g.caption || '(group)'} icon="folder" depth={1}
                    selected={sel.gi === gi && sel.ii == null} onClick={() => setSel({ type: 'group', ti, gi })} />
                  {sel.gi === gi && g.items.filter((it) => it.kind !== 'columnBreak').map((it, idx) => {
                    const realIdx = g.items.indexOf(it);
                    return (
                      <TreeRow key={idx} label={(it.caption || '').replace(/\n/g, ' ')} icon={undefined} depth={2}
                        selected={sel.ii === realIdx} onClick={() => setSel({ type: 'item', ti, gi, ii: realIdx })} badge={it.kind} />
                    );
                  })}
                </React.Fragment>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Live preview + JSON */}
      <Resizer side="left" />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, minWidth: 0, minHeight: 0 }}>
        <div style={{ ...panel, flex: 'none' }}>
          <div style={panelHead}><FxIcon name="visibility" size={15} /> Live preview</div>
          <div style={{ padding: 12, overflowX: 'auto' }}>
            <FxRibbonToolbar definition={definition} activeTabIndex={sel.ti} style={{ width: 'max-content' }} />
          </div>
        </div>
        <div style={{ ...panel, flex: 1, minHeight: 0 }}>
          <div style={panelHead}><FxIcon name="data_object" size={15} /> JSON</div>
          <pre style={{
            margin: 0, padding: 12, overflow: 'auto', flex: 1, minHeight: 0,
            fontFamily: 'var(--fx-font-mono)', fontSize: 12, lineHeight: '17px',
            color: 'var(--md-sys-color-on-surface)', background: 'var(--md-sys-color-surface-container-lowest)',
          }}>{json}</pre>
        </div>
      </div>

      {/* Inspector */}
      <Resizer side="right" />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, minWidth: 0 }}>
        <div style={{ ...panel, flex: 1 }}>
          <div style={panelHead}><FxIcon name="tune" size={15} /> Inspector</div>
          <div style={{ padding: 12, overflowY: 'auto' }}>
            {selectedItem && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, padding: 10, borderRadius: 'var(--fx-radius-control)', background: 'var(--md-sys-color-surface-container-low)' }}>
                <FxRibbonIconView iconKey={selectedItem.icon} size={24} color="var(--md-sys-color-primary)" />
                <span style={{ fontSize: 13, fontWeight: 600 }}>{(selectedItem.caption || '').replace(/\n/g, ' ')}</span>
              </div>
            )}
            {inspector.map(([l, v, m]) => <Field key={l} label={l} value={v} mono={m} />)}
          </div>
        </div>
        <div style={{ ...panel, flex: 'none' }}>
          <div style={panelHead}><FxIcon name="check_circle" size={15} /> Validation</div>
          <div style={{ padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: 'var(--md-sys-color-success)' }}>
            <FxIcon name="check_circle" size={16} filled color="var(--md-sys-color-success)" /> Definition valid
          </div>
        </div>
      </div>
    </div>
  );
}
