import React from 'react';
import { FxIcon } from '../core/FxIcon.jsx';

const LOCALES = [
  { code: 'en', label: 'English' },
  { code: 'th', label: 'ไทย' },
  { code: 'ja', label: '日本語' },
  { code: 'ne', label: 'नेपाली' },
];

const DEFAULT_ENTRIES = [
  { key: 'ribbon.home', en: 'Home', th: 'หน้าหลัก', ja: 'ホーム', ne: 'गृह' },
  { key: 'clipboard.copy', en: 'Copy', th: 'คัดลอก', ja: 'コピー', ne: 'प्रतिलिपि' },
  { key: 'clipboard.paste', en: 'Paste', th: 'วาง', ja: '貼り付け', ne: 'टाँस्नुहोस्' },
  { key: 'organize.delete', en: 'Delete', th: 'ลบ', ja: '削除', ne: 'मेटाउनुहोस्' },
  { key: 'organize.rename', en: 'Rename', th: 'เปลี่ยนชื่อ', ja: '名前を変更', ne: 'नाम परिवर्तन' },
  { key: 'new.folder', en: 'New folder', th: 'โฟลเดอร์ใหม่', ja: '新しいフォルダー', ne: 'नयाँ फोल्डर' },
  { key: 'select.all', en: 'Select all', th: 'เลือกทั้งหมด', ja: 'すべて選択', ne: 'सबै चयन' },
];

/**
 * FxLocalizationGallery — one-window localization proof surface comparable to
 * Xojo's FxLocalizationGallery. A locale switcher plus a key × locale matrix
 * (EN / TH / JA / NE) with the active locale column highlighted — proves Thai and
 * other scripts render in IBM Plex Sans Thai.
 */
export function FxLocalizationGallery({ entries = DEFAULT_ENTRIES, locale = 'en', onLocaleChange, style = {}, ...rest }) {
  const [active, setActive] = React.useState(locale);
  React.useEffect(() => setActive(locale), [locale]);
  const pick = (c) => { setActive(c); onLocaleChange && onLocaleChange(c); };

  return (
    <div style={{ fontFamily: 'var(--md-sys-typescale-font-plain)', ...style }} {...rest}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
        <FxIcon name="translate" size={18} color="var(--md-sys-color-primary)" />
        <span style={{ fontSize: 13, fontWeight: 600 }}>Localization</span>
        <div style={{ flex: 1 }} />
        <div style={{ display: 'inline-flex', border: '1px solid var(--md-sys-color-outline)', borderRadius: 'var(--fx-radius-control)', overflow: 'hidden' }}>
          {LOCALES.map((l, i) => {
            const sel = l.code === active;
            return (
              <button key={l.code} type="button" onClick={() => pick(l.code)}
                style={{
                  padding: '0 12px', height: 28, border: 'none', borderLeft: i ? '1px solid var(--md-sys-color-outline)' : 'none',
                  background: sel ? 'var(--md-sys-color-secondary-container)' : 'var(--fx-control-bg)',
                  color: sel ? 'var(--md-sys-color-on-secondary-container)' : 'var(--md-sys-color-on-surface)',
                  font: 'inherit', fontSize: 12.5, fontWeight: sel ? 600 : 500, cursor: 'pointer',
                }}>{l.label}</button>
            );
          })}
        </div>
      </div>
      <div style={{ border: '1px solid var(--fx-grid-line)', borderRadius: 'var(--fx-radius-control)', overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '150px repeat(4, 1fr)', background: 'var(--fx-grid-header-bg)', borderBottom: '1px solid var(--fx-grid-line)' }}>
          {['Key', ...LOCALES.map((l) => l.label)].map((h, i) => {
            const isActiveCol = i > 0 && LOCALES[i - 1].code === active;
            return (
              <div key={i} style={{
                padding: '5px 10px', fontSize: 10.5, fontWeight: 600, textTransform: i === 0 ? 'uppercase' : 'none', letterSpacing: '.3px',
                color: isActiveCol ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-on-surface-variant)',
                background: isActiveCol ? 'var(--fx-grid-selection-bg)' : 'transparent',
                borderRight: '1px solid var(--fx-grid-line)', fontFamily: i === 0 ? 'var(--fx-font-mono)' : 'inherit',
              }}>{h}</div>
            );
          })}
        </div>
        <div style={{ maxHeight: 240, overflowY: 'auto' }}>
          {entries.map((e, ri) => (
            <div key={e.key} style={{ display: 'grid', gridTemplateColumns: '150px repeat(4, 1fr)', background: ri % 2 ? 'var(--fx-grid-row-alt-bg)' : 'transparent', borderBottom: '1px solid var(--fx-grid-line)' }}>
              <div style={{ padding: '6px 10px', fontSize: 11.5, fontFamily: 'var(--fx-font-mono)', color: 'var(--md-sys-color-on-surface-variant)', borderRight: '1px solid var(--fx-grid-line)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{e.key}</div>
              {LOCALES.map((l) => {
                const isActiveCol = l.code === active;
                return (
                  <div key={l.code} style={{
                    padding: '6px 10px', fontSize: 13, borderRight: '1px solid var(--fx-grid-line)',
                    color: 'var(--md-sys-color-on-surface)', fontWeight: isActiveCol ? 500 : 400,
                    background: isActiveCol ? 'color-mix(in srgb, var(--fx-grid-selection-bg) 45%, transparent)' : 'transparent',
                  }}>{e[l.code]}</div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
