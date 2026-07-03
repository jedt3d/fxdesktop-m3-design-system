**ภาษาไทย** · [English](crosswalk.md)

# Crosswalk — Flutter / Jaspr / Web

หนึ่งดีไซน์ สี่เป้าหมาย โทเคน CSS ของเว็บเป็นหลัก (canonical) เอกสารนี้แมปไปยัง Flutter (`ColorScheme`/`TextTheme`/`FxTheme`) และ Jaspr ลำดับความสำคัญ: **Flutter Mobile → FxDesktop → Jaspr → Web** Seed: **#2563EB**

## บทบาทของสี (Color roles)
เว็บ `--md-sys-color-*` ↔ Flutter `ColorScheme` (ชื่อเดียวกัน แบบ camelCase) สร้างด้วย `ColorScheme.fromSeed(seedColor: Color(0xFF2563EB))` หรือปักค่าแบรนด์เหล่านี้:

| บทบาท | สว่าง | มืด (สไตล์ GitHub คอนทราสต์ต่ำ) |
|---|---|---|
| primary | `#2563EB` | `#388BFD` |
| onPrimary | `#FFFFFF` | `#FFFFFF` |
| primaryContainer | `#DBEAFE` | `#1F2F4D` |
| surface | `#FBFCFD` | `#0D1117` |
| onSurface | `#1A1C1E` | `#C9D1D9` |
| onSurfaceVariant | `#43474E` | `#8B949E` |
| surfaceContainer | `#EEF0F2` | `#161B22` |
| outline | `#9AA2AD` | `#484F58` |
| outlineVariant (เส้นแบ่ง) | `#D1D5DB` | `#30363D` |
| error | `#DC2626` | `#F85149` |

ค่าเชิงความหมายเพิ่มเติม (ไม่อยู่ใน `ColorScheme`): success `#16A34A`/`#3FB950`, warning `#B45309`/`#D29922` โทเคนตาราง ↔ `FxTheme`: gridLine `#D1D5DB`, header `#F3F4F6`, altRow `#F9FAFB`, selection `#DBEAFE` **ธีมมืดคือจานสี GitHub** — ใช้คอลัมน์มืดตามตัวอักษร ไม่ใช่ `fromSeed(brightness: dark)` เพื่อให้ได้ความรู้สึกที่ตั้งใจ Dynamic color: tonal ramp อยู่ใน `tokens/palettes.css`; Flutter สร้างใหม่จาก seed ตอนรันไทม์

## ตัวอักษร (เน้นไทยเป็นหลัก หลายอักษร)
| โทเคนเว็บ / เจตนา | ฟอนต์ | Flutter `TextTheme` |
|---|---|---|
| `--fx-font-ui` (UI/หัวข้อ/แสดงผล) | Noto Sans Thai (ไม่มีหัว) + Noto Sans | ผ่าน `google_fonts`, ไทยไม่มีหัว |
| `--fx-font-reading` (ย่อหน้า) | Noto Sans Thai **Looped** + Noto Sans | สไตล์อ่าน; ความสูงบรรทัด +25% |
| `--fx-font-mono` (ข้อมูล/โค้ด) | Roboto Mono | สไตล์ monospace |
| `--fx-lh-ui` 1.4 / `--fx-lh-reading` 1.75 | เจตนาความสูงบรรทัด | `height:` บน TextStyle |

สเกลตัวอักษร: `--md-sys-typescale-<role>-*` ↔ `TextTheme` (`titleLarge`, `bodyMedium`, `labelLarge`, …) Flutter: bundle Noto หรือใช้ `google_fonts`; ตั้ง `fontFamilyFallback` ต่ออักษร (Noto Sans Thai/JP/Devanagari/Arabic/Tamil) อย่าตั้งความสูงบรรทัดตามละตินเพียงอย่างเดียว ดู `research/multiscript-typography.md`

## ความหนาแน่นและรูปทรง
| แนวคิด | โทเคนเว็บ | Flutter |
|---|---|---|
| ความสูงคอนโทรล compact/regular/large | `--fx-control-h-*` 28/34/42 | `FxControlSize` (28/34/42) / `VisualDensity.compact` |
| ความสูงคอนโทรลมือถือ | `[data-density="comfortable"]` 40/48/56 | `VisualDensity.standard/comfortable` |
| รัศมีคอนโทรล | `--fx-radius-control` 4 | `FxTheme.borderRadius = 4` |
| รัศมีริบบอน | `--fx-radius-ribbon` 2 | `FxRibbonThemeData.borderRadius = 2` |
| ความสูงแถว | `--fx-row-h` 30 | เมตริก list/grid |
| ระยะห่าง | `--fx-space-*` (ตารางย่อย 4px บน 8dp) | `EdgeInsets` ทวีคูณของ 4/8 |
| elevation | `--md-sys-elevation-*` | elevation / เงาของ `ThemeData` |
| การเคลื่อนไหว | `--md-sys-motion-*` 120–300ms | `MotionScheme` / durations |

## API ของคอมโพเนนต์
ชื่อ `Fx*` **เหมือนกัน** ทั้งในดีไซน์ซิสเทมและแพ็กเกจ `fx_desktop` ของ Flutter (และแมปกับ Xojo `Desktop*`/`Web*` ผ่าน `toTemplateMap()` ของแต่ละ descriptor) สร้างเฉพาะ 30 ตัวใน `fxComponentRegistry` ตัวช่วยเฉพาะเว็บ: `FxIcon` (Flutter ใช้ `Icons.*`), `FxFlexItem`, `FxGridItem` รักษารูปแบบ JSON/generator (`toJson`/`toTemplateMap`) และชื่อคลาส Xojo ในโค้ดที่สร้าง

บริการเฟรมเวิร์กที่ต้องเคารพ: **`FxUndoScope`** (undo เชิงความหมายระดับแอป — ห่อทั้งแอป) **localization** (ARB EN/TH/JA/NE + `FxLocalizedText` + สะพาน PO/POT + QA) **lookup provider** (Map/Enum/Db) บนเว็บอาจ mock ไว้พร้อมหมายเหตุ; สัญญาจริงอยู่ใน `research/fxdesktop-knowledge-map.md`

## Jaspr (สะพานเว็บ/Dart — พลเมืองชั้นหนึ่ง)
Jaspr ใช้ได้ **ทั้งสองฝั่ง** จึงเป็นสะพานตามธรรมชาติ:
- **การจัดสไตล์:** ฉีด `styles.css` เป็น stylesheet (link หรือ `@Import`) แล้วใช้ CSS custom property ในสไตล์คอมโพเนนต์เหมือนเว็บทุกประการ — รวมสวิตช์ `[data-theme]` และ `[data-density]`
- **โมเดล/ตรรกะ:** ใช้ค่า `ColorScheme`/`FxTheme` ของ Dart และโมเดลข้อมูล FxDesktop (`FxRibbonDefinition`, `FxListBoxColumn`, `FxLookupProvider`, `FxUndoController`) ซ้ำได้โดยตรง เพราะ Jaspr เป็น Dart — ตรรกะริบบอน/ตาราง/lookup/undo จึงใช้ร่วมกับฝั่ง Flutter ขณะที่การเรนเดอร์ใช้โทเคน CSS
- **กฎ:** ถือ Jaspr เป็น *เว็บเดสก์ท็อป* โดยปริยาย (`[data-density="compact"]`); สลับเป็น comfortable สำหรับเป้าหมายเว็บมือถือ ริบบอน/ListBox/Grid ยังเป็นของเดสก์ท็อปเท่านั้น

## Web / CSS-JS
ลิงก์ `styles.css` (ไฟล์รวม `@import`) ใช้ `var(--md-sys-color-*)` / `var(--fx-*)` mount React component จาก `_ds_bundle.js` ภายใต้ `window.<Namespace>` (รันคอมไพเลอร์ของดีไซน์ซิสเทมเพื่อดู namespace ที่แน่นอน) หรืออ่าน `components/<group>/*.jsx` เป็นตัวอย่างอ้างอิง โหลด Material Symbols จาก CDN สำหรับไอคอน
