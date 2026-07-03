**ภาษาไทย** · [English](readme.md)

# FxDesktop DS

**ดีไซน์ซิสเทมบนพื้นฐาน Material 3 ที่ปรับมาเพื่อเดสก์ท็อป** — คอนโทรลหนาแน่น รองรับเมาส์และคีย์บอร์ด มีริบบอนทูลบาร์ และพื้นผิวแบบตารางข้อมูล เป็นคู่ฉบับเว็บ/HTML ของไลบรารีคอมโพเนนต์ [**FxDesktop**](https://github.com/jedt3d/FxDesktop) บน Flutter และปรับ Material 3 ของ Google จากระบบที่เน้นมือถือมาเป็นระบบที่เข้ากับหน้าต่างเดสก์ท็อปจริง แผงตรวจสอบ (inspector) ฟอร์มหนาแน่น และเครื่องมือสไตล์ Xojo

ผู้นำไปใช้ลิงก์ไฟล์เดียว: **`styles.css`** (เป็นไฟล์รวม `@import`) คอมโพเนนต์โหลดจาก bundle ที่คอมไพล์แล้วภายใต้ namespace ที่ `check_design_system` รายงาน

---

## บริบทของผลิตภัณฑ์

FxDesktop คือ **ไลบรารีคอมโพเนนต์และเลย์เอาต์ที่เน้นเดสก์ท็อปเป็นหลัก** บน Flutter สำหรับสร้างเครื่องมือออกแบบ UI ตัวอย่างพรีวิว และตัวสร้างโค้ดสไตล์ Xojo จาก README ของตัวมันเอง: *"FxDesktop ไม่ใช่ตัวห่อดีไซน์ซิสเทมสำหรับมือถือ Flutter มีพื้นฐานเลย์เอาต์สำหรับมือถือและแท็บเล็ตที่ดีอยู่แล้ว ฟีเจอร์ responsive ถูกเพิ่มที่นี่เฉพาะเมื่อช่วยงานหน้าต่างเดสก์ท็อป Flutter Web/WASM แผงแบบแยก (split panes) inspector หรือเวิร์กโฟลว์เดสก์ท็อปหลายขนาด"*

ไลบรารีนี้ให้เลย์เอาต์แบบ CSS (`FxFlexLayout`, `FxGridLayout`) คอนโทรลเดสก์ท็อปเทียบเท่า Xojo (`FxButton`, `FxTextField`, `FxGroupBox`, …) คอนโทรลข้อมูลเชิงลึก (`FxListBox`, `FxGrid`) `FxRibbonToolbar` ที่เป็น widget โดยตรง พร้อม `FxRibbonDesigner` ที่ฝังได้ ระบบ undo เชิงความหมายระดับแอป และโลคัลไลเซชันสี่ภาษา (EN/TH/JA/NE) สร้างบน Flutter Material 3 (`useMaterial3: true`) แต่จงใจให้หนาแน่นและกระชับกว่า Material บนมือถือ

ดีไซน์ซิสเทมนี้ถ่ายทอดรากฐานและคอมโพเนนต์เหล่านั้นเป็น web tokens + React primitives เพื่อให้ดีไซเนอร์สร้างต้นแบบอินเทอร์เฟซ FxDesktop ด้วย HTML ได้

### แหล่งอ้างอิงที่ใช้ (เก็บไว้อ้างอิง — ผู้อ่านอาจไม่มีสิทธิ์เข้าถึง)
- **โค้ดเบสไลบรารี Flutter:** `FxDesktop/` (mounted) — แหล่งความจริงของ token คือ `lib/src/fx_theme.dart` และ `lib/src/fx_ribbon_theme.dart`; รายการคอมโพเนนต์จาก `lib/src/fx_components.dart` (`fxComponentRegistry`); ริบบอน Explorer จาก `FxRibbonSamples.explorer()`; seed color + ธีมตัวอย่างจาก `fx-desktop-example/lib/main.dart`
- **GitHub:** <https://github.com/jedt3d/FxDesktop> — ดูพฤติกรรม widget ที่แม่นยำ การแมปกับ Xojo ความลึกของ ListBox/Grid และสคีมาของริบบอน
- **Material 3 skill (ที่วิเคราะห์แล้ว):** <https://github.com/jedt3d/material-3-skill> — สกิล MD3 ที่เน้น Compose/มือถือ ซึ่งระบบนี้นำมาปรับสำหรับเดสก์ท็อป
- **ฟอนต์:** ตระกูล Noto (เน้นไทยเป็นหลัก) จาก Google Fonts CDN — **Noto Sans Thai Looped** (อ่านข้อความยาว/มี "หัว") **Noto Sans Thai** (UI/ไม่มีหัว) **Noto Sans** (ละติน) **Roboto Mono** (ข้อมูล) ดู `research/multiscript-typography.md` (เดิมสร้างต้นแบบด้วยฟอนต์ IBM Plex ที่ผู้ใช้อัปโหลด)

> **สำรวจ repository ข้างต้น** เพื่อสร้างงานดีไซน์ FxDesktop ที่มีความละเอียดสูงขึ้น — ซอร์ส Flutter มีค่าเมตริกที่แม่นยำ ความหมายของเมาส์/คีย์บอร์ด และการแมปกับ Xojo มากกว่าที่ดีไซน์ซิสเทมนี้ครอบคลุม

---

## Material 3 → เดสก์ท็อป: การวิเคราะห์ช่องว่าง

`material-3-skill` **เน้น Compose/มือถือ**: เป้าสัมผัส 48dp มุมโค้งเต็ม เงาแบบ tonal อย่างเดียว การนำทางด้านล่าง (bottom navigation) และคลาสหน้าต่างแบบมือถือ→พับได้ FxDesktop ต้องการท่าทีที่ต่างออกไป ดีไซน์ซิสเทมนี้เข้ารหัสส่วนที่ปรับสำหรับเดสก์ท็อปดังนี้:

| ประเด็น | Mobile M3 | FxDesktop DS (เดสก์ท็อป) |
|---|---|---|
| ความสูงคอนโทรล | 40–56dp | **28 / 34 / 42px** (`FxControlSize` compact/regular/large) |
| รัศมีมุม | 8–เต็ม | **ริบบอน 2px · คอนโทรล 4px** (เหลี่ยม หนาแน่น) |
| ข้อความเนื้อหา | 16px | **13–14px** (เนื้อหาต่อหน้าจอมากขึ้น) |
| อินพุตหลัก | สัมผัส | **เมาส์และคีย์บอร์ด**: state layer ของ hover/press, focus ring, การคลิกขวา, keytip, การไล่ tab |
| การแสดงข้อมูล | ลิสต์ | **ตารางหนาแน่น** — `FxListBox` (เลือกเรคคอร์ด, จัดเรียง, เลือกหลายแถว) + `FxGrid` (แก้ไขเซลล์ในที่) เส้นตาราง แถวสลับสี แถวหัวตาราง |
| พื้นผิวคำสั่ง | app bar / bottom nav | **ริบบอนทูลบาร์** (แท็บ → กลุ่ม → คำสั่งใหญ่/กลาง/เล็ก, split/dropdown, การขึ้นคอลัมน์) |
| เลย์เอาต์ | แผงเดียว พับได้ | **หลายแผง**: ตาราง + inspector, split pane, group box |
| เงา (elevation) | tonal อย่างเดียว | tonal **+ เงาแคบกระจายน้อย** สำหรับ overlay บนพื้นหลังที่แน่น |
| การเคลื่อนไหว | สปริง/แสดงอารมณ์ | **การเคลื่อนไหวเชิงประโยชน์ที่รวดเร็ว** (120–200ms) ไม่มีสปริงเด้งบนคอนโทรลหนาแน่น |

สิ่งที่สกิลมือถือยังขาดสำหรับเดสก์ท็อปและดีไซน์ซิสเทมนี้เพิ่มเข้ามา: **ระบบความหนาแน่น** โทเคน **focus + คีย์ลัดที่เน้นคีย์บอร์ด** โทเคน **ตาราง/กริด** (`--fx-grid-*`) ชุดโทเคน **ริบบอน** (`--fx-ribbon-*`) และแนวทางเลย์เอาต์ **หลายแผง** ที่หนาแน่น

---

## รากฐานของเนื้อหา (Content fundamentals)

ข้อความของ FxDesktop **กระชับ เป็นมืออาชีพ และให้ความรู้สึกเหมือนเครื่องมือ** — อ่านแล้วเหมือนแอปพลิเคชันธุรกิจบนเดสก์ท็อป ไม่ใช่งานการตลาด

- **น้ำเสียง:** เป็นกลางและเชิงแนะนำ ป้ายกำกับฟิลด์เป็นคำนามสั้น ("Customer", "Order No", "Status", "Due date") ข้อความช่วยเหลือเป็นประโยคบอกเล่าสั้น ("Required single-line input.", "Groups on commit/blur.")
- **การใช้ตัวพิมพ์:** ใช้ **Sentence case** กับป้ายกำกับ ปุ่ม และเมนู ("New folder", "Copy path", "Select all", "Save changes") ไม่ใช่ Title Case ส่วนหัวคอลัมน์ในตารางแสดงเป็น `UPPERCASE` ด้วยการจัดสไตล์ ไม่ใช่ที่ตัวข้อความต้นทาง
- **บุรุษ:** หลีกเลี่ยง "I"/"you" กล่าวถึงวัตถุ ไม่ใช่ผู้ใช้ ("Paste from clipboard", "Move to")
- **ไม่ใช้อีโมจิ** ไอคอนเป็นตัวสื่อความหมายทางภาพ ไม่ใช้อีโมจิในข้อความผลิตภัณฑ์
- **ตัวเลขและข้อมูล** ใช้ฟอนต์ mono: เลขที่ออเดอร์ ยอดรวม hex เวลา
- **โลคัลไลเซชันเป็นเรื่องสำคัญอันดับต้น** ทุกคำสั่งมีเวอร์ชัน EN/TH/JA/NE; ข้อความไทย (เช่น "หน้าหลัก", "คัดลอก") ต้องเรนเดอร์ถูกต้อง — จึงใช้ **Noto Sans Thai** (ไม่มีหัว) สำหรับ UI และ **Noto Sans Thai Looped** สำหรับอ่านข้อความยาว คำภาษาอังกฤษที่ซ้ำกันก็ยังมี key เฉพาะตามบริบท
- **ความรู้สึกโดยรวม:** แม่นยำ หนาแน่น เชื่อถือได้ เป็นเครื่องมือของผู้ใช้ระดับสูงที่เคารพเวลาและพื้นที่หน้าจอของผู้ปฏิบัติงาน

ตัวอย่างจากซอร์ส: ปุ่ม `Primary`, `Cancel`, `Save order`; คำสั่งริบบอน `Pin to Quick access`, `Copy path`, `Paste shortcut`, `Invert selection`; ข้อความช่วยเหลือ `Comparable to DesktopTextField/WebTextField.`

---

## รากฐานทางภาพ (Visual foundations)

- **สี** — ชุดสี Material 3 ที่สร้างรอบ seed **`#2563eb`** ของ FxDesktop (สีน้ำเงินแบรนด์ = `primary`) โทนกลางสีเทาสำหรับ `secondary` สีเขียวอมฟ้า (teal) สำหรับ `tertiary` พร้อม `success #16a34a` / `warning #b45309` / `error #dc2626` สำหรับสถานะการตรวจสอบและเซลล์ มีทั้งธีมสว่างและมืดเต็มรูปแบบ (`[data-theme="dark"]`) พื้นผิวเป็นชั้นโทนเกือบกลาง ไม่ใช่สีจัด ไม่มีภาพประกอบ — ระบบนี้คือ chrome ไม่ใช่ภาพถ่าย
- **ตัวอักษร** — เน้นไทยเป็นหลัก มีสองเจตนาตามบทบาท: **Noto Sans Thai** (ไม่มีหัว) + **Noto Sans** สำหรับ UI/หัวข้อ/การแสดงผล; **Noto Sans Thai Looped** ("หัว" ของไทยช่วยการอ่านเหมือน serif ของละติน) สำหรับย่อหน้า/ข้อความยาว โดยเพิ่ม **ความสูงบรรทัด +~25%**; **Roboto Mono** สำหรับข้อมูล/ตัวเลข/hex/JSON/คีย์ลัด (ไม่ใช้กับเนื้อความอักษรซับซ้อน) อักษรซับซ้อน (ไทย/เวียดนาม/อาหรับ/ทมิฬ) วางเครื่องหมายซ้อนกันในแนวตั้ง จึงต้องตั้งความสูงบรรทัดตามอักษร ไม่ใช่ตั้งตามละติน ดู `research/multiscript-typography.md` สเกลตัวอักษร M3 ปรับให้กระชับ/เล็กลงเพื่อความหนาแน่น (เนื้อหา 13–14px)
- **ระยะห่าง (Spacing)** — ฐาน 8dp พร้อม **ตารางย่อย 4px สำหรับเดสก์ท็อป** ที่ทำงานหลัก (เซลล์หนาแน่น ระยะริบบอน) ระยะขอบคอนโทรลของ `FxTheme` คือ 10px แนวนอน
- **รูปทรง (Shape)** — กระชับ: คอนโทรลริบบอน **2px** คอนโทรลมีกรอบ **4px** เมนู 6px การ์ด 8px และ `full` สงวนไว้สำหรับ chip/badge/swatch เท่านั้น ปุ่มหลักเป็นสี่เหลี่ยม ไม่ใช่ทรงแคปซูล
- **พื้นหลัง** — พื้นผิว tonal เรียบ พื้นหลังแอป `#f6f7f9`; พื้นหลังคอนโทรลสีขาว (`surface-container-lowest`) **ไม่มี gradient ไม่มีเท็กซ์เจอร์ ไม่มีภาพประกอบ ไม่มีภาพเต็มพื้นที่**
- **เส้นขอบ** — 1px คือตัวหลัก `outline` สำหรับขอบคอนโทรล/กรอบ text-field; `outline-variant` สำหรับเส้นแบ่งและเส้นตาราง (`#d1d5db`)
- **เงา** — ใช้ tonal elevation ก่อน; **เงาแคบกระจายน้อย** (elevation 1–5) เฉพาะสำหรับ overlay (เมนู dropdown ไดอะล็อก แถวที่ลาก) ไม่ใช้เงาลอยนุ่มแบบมือถือ
- **การ์ด** — รัศมี 8px ขอบ `outline-variant` 1px พื้นหลัง `surface` เงาน้อยหรือไม่มีในสถานะปกติ; group box ใช้กรอบ `fieldset` ที่มีชื่อ
- **สรุปรัศมีมุม** — 2 / 4 / 6 / 8 / 12 / full
- **แอนิเมชัน** — การเคลื่อนไหวเชิงประโยชน์ที่รวดเร็ว, hover/press 120ms, overlay 160–200ms; ใช้เส้นโค้ง easing แบบ standard/emphasized ของ M3 ไม่มีลูปตกแต่งไม่รู้จบ (มีเพียง `FxProgressWheel` ที่หมุน) เคารพ `prefers-reduced-motion`
- **Hover** — state layer สีหลักบางๆ (`--fx-state-hover`, primary 8%) **Press** — เลเยอร์ลึกขึ้น 14% + ขยับ 0.5px บนปุ่ม ไม่มีการย่อ/เด้ง **Focus** — focus ring สีหลัก 2px (เน้นคีย์บอร์ด)
- **การเลือก** — แถว/เซลล์ใช้ `--fx-grid-selection-bg #dbeafe` (น้ำเงิน) กับข้อความ `#0f2d6b`; ธีมมืดสลับเป็น `#274b8f`
- **ความโปร่งใส/เบลอ** — ใช้อย่างประหยัด; state layer ใช้ alpha แบบ `color-mix` ไม่มี glassmorphism
- **กฎเลย์เอาต์** — ริบบอนด้านบนและแถบสถานะตรึงอยู่กับที่; การเลื่อนอยู่ในแผงเนื้อหาและในตาราง ไม่ใช่ที่หน้าต่าง รูปแบบมาตรฐานคือหลายแผงหนาแน่น (ตาราง + inspector)

---

## ไอคอน (Iconography)

- **ระบบ:** [**Material Symbols (Outlined)**](https://fonts.google.com/icons) โหลดจาก Google Fonts CDN — ตรงกับ Material Icons ของ Flutter ที่ FxDesktop ใช้มากที่สุด ⚠️ *หมายเหตุการแทนที่:* แพ็กเกจ Flutter ใช้ชุด `Icons.*` เนทีฟ + registry แบบ `iconKey` (Material/SVG/PNG) สำหรับริบบอน; บนเว็บเราแทนด้วย Material Symbols Outlined ที่น้ำหนักตรงกัน หากต้องการ SVG/PNG ริบบอนที่ตรงเป๊ะ ให้ดึงจาก repo FxDesktop
- **ตัวห่อ:** `FxIcon` (ส่วนเพิ่มโดยตั้งใจของดีไซน์ซิสเทม) เรนเดอร์ glyph ของ Material Symbols ใดๆ ด้วย `size`/`color`/`filled`/`weight`; `FxRibbonIconView` แมป `iconKey` ของริบบอน (เช่น `copy`, `move_to`, `new_folder`) เป็น glyph ผ่าน registry สะท้อนตัวเรนเดอร์ไอคอนของ Flutter
- **การใช้งาน:** ไอคอน 16px ในคอนโทรลหนาแน่น/ริบบอนเล็ก, 18px ค่าเริ่มต้นในคอนโทรล, 32px สำหรับคำสั่งใหญ่ของริบบอน แบบ Outlined (ไม่เติมสี) เป็นค่าเริ่มต้น; แบบเติมสีใช้ยืนยันสถานะ (success/warning) หัวคอลัมน์ "✓" และเซลล์ boolean เรนเดอร์เป็น glyph เครื่องหมายถูก
- **ไม่ใช้อีโมจิ ไม่วาด SVG เอง** ไม่มีโลโก้/ภาพประกอบแบรนด์ในซอร์ส
- **โหลดครั้งเดียวต่อหน้า:** `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200">`

---

## แบรนด์ / โลโก้

ซอร์ส FxDesktop **ไม่มีโลโก้** ที่ใดควรมีโลโก้ ให้วางชื่อด้วย Noto Sans Thai Bold โดยคำนำหน้า **`Fx`** เป็นสีน้ำเงินแบรนด์ (`#2563eb`) **อย่า** ประดิษฐ์โลโก้ขึ้นเอง ดูการ์ดแบรนด์ "Wordmark"

---

## ส่วนเพิ่มโดยตั้งใจ (Intentional additions)

ที่เหลือแมป 1:1 กับ `fxComponentRegistry` มีสองส่วนที่เพิ่มเข้ามา และระบุไว้ทั้งคู่:
- **`FxIcon`** — ตัวห่อ Material Symbols แพ็กเกจ Flutter ใช้ `Icons.*` โดยตรง แต่เว็บต้องมีตัวห่อ glyph ใช้โดยทุกคอมโพเนนต์ที่แสดงไอคอน
- **`FxFlexItem` / `FxGridItem`** — ตัวช่วยลูกที่ส่งออกคู่กับ `FxFlexLayout` / `FxGridLayout` (สะท้อน `FxFlexItem` ใน API ของ Flutter)

---

## ดัชนี / รายการไฟล์ (Index / manifest)

**ราก (Root)**
- `styles.css` — ทางเข้าหลัก (ไฟล์รวม `@import`; ลิงก์ไฟล์นี้)
- `tokens/` — `fonts.css` (Noto CDN), `palettes.css` (tonal ramp), `colors.css`, `typography.css`, `spacing.css`, `shape.css`, `elevation.css`, `density.css` (เลเยอร์เมตริก compact/comfortable)
- `fonts/` — ไฟล์ IBM Plex TTF เดิม (แทนที่ด้วย Noto CDN; เก็บไว้สำหรับ bundle ออฟไลน์)
- `guidelines/` — การ์ดตัวอย่างรากฐาน 16+ ใบ (Colors / Type / Spacing / Shape / Brand) + `foundations.md`/`.th.md`
- `guides/` — คู่มือสองภาษาสำหรับคน: `quickstart`, `principles`, `do-and-dont`, `composition-patterns`, `accessibility`
- `LICENSE` (MIT) · `CHANGELOG.md` · `CONTRIBUTING.md` (สองภาษา)
- `components/` — React primitives (ดูด้านล่าง)
- `ui_kits/` — การสร้างหน้าจอผลิตภัณฑ์เต็มรูปแบบ
- `SKILL.md` — ทางเข้าที่เข้ากันได้กับ Agent Skills
- `references/` — คู่มือการนำไปใช้: `desktop-profile.md`, `component-behavior.md` (ต่อแพลตฟอร์ม), `crosswalk.md` (Flutter/Jaspr/Web), `thai-voice.md` (คู่มือการแปล)
- `research/` — ความรู้เฟรมเวิร์กจากซอร์ส: `fxdesktop-knowledge-map.md`, `fxdesktop-source-analysis.md`, `multiscript-typography.md`
- `AGENTS.md` — วิธีที่ coding agent (Codex / Claude Code) ใช้ระบบนี้ต่อแพลตฟอร์ม (Flutter → Jaspr → Web) พร้อม token crosswalk เต็ม
- `readme.md` / `readme.th.md` — ไฟล์นี้ (อังกฤษ / ไทย)

**คอมโพเนนต์** (`components/<group>/` แต่ละตัวมี `.jsx` + `.d.ts` + `.prompt.md` + การ์ดกลุ่ม)
- `core/` — FxIcon
- `forms/` — FxButton, FxTextField, FxTextArea, FxCheckBox, FxLabel, FxStyledLabel
- `choice/` — FxRadioButton, FxRadioGroup, FxPopupMenu, FxComboBox, FxLookupComboBox, FxSlider, FxColorPicker
- `datetime/` — FxDateTimePicker
- `navigation/` — FxSegmentedButton, FxTabPanel, FxPagePanel, FxCardContainer, FxDisclosureTriangle
- `mobile/` — FxFab, FxBottomNav, FxChip (รูปแบบสัมผัส Material 3; เดสก์ท็อปใช้ริบบอน/rail แทน)
- `containers/` — FxGroupBox, FxSeparator
- `feedback/` — FxProgressBar, FxProgressWheel
- `data/` — FxListBox, FxGrid
- `layout/` — FxFlexLayout (+FxFlexItem), FxGridLayout (+FxGridItem)
- `l10n/` — FxLocalizationGallery
- `ribbon/` — FxRibbonToolbar, FxRibbonDesigner, FxRibbonIconView (+ นิยาม Explorer ใน `samples.js`)

**เทมเพลต** (`templates/<slug>/` — จุดเริ่มต้นสำหรับผู้นำไปใช้ เขียนเป็น Design Component)
- `explorer-shell/` — โครงแอปริบบอน Explorer พร้อมสวิตช์ธีมสว่าง/มืด
- `data-gallery/` — ListBox + Grid + lookup
- `ribbon-designer/` — พื้นผิวตัวออกแบบริบบอน
- `mobile-order/` — หน้าจอออเดอร์แบบสัมผัสที่ปรับตามหน้าจอ

**UI kits** (`ui_kits/<product>/index.html` + `README.md`)
- `explorer_shell/` — โครงแอปริบบอน Explorer (ริบบอน + ตารางออเดอร์ + inspector) — *Starting Point*
- `data_gallery/` — แกลเลอรี ListBox & Grid (จัดเรียง เลือก แก้ไขในที่ lookup)
- `ribbon_designer/` — ตัวออกแบบริบบอน (tree + preview + inspector + JSON)
- `component_harness/` + `mobile_demo/` — ทุกตระกูลคอมโพเนนต์ หนึ่งแถวต่อหนึ่งตัวพร้อมสถานะต่างๆ (Kitchen Sink เดสก์ท็อป + เดโมสัมผัสที่ปรับตามหน้าจอ)

---

## หมายเหตุความครอบคลุม

ทุกตระกูลจาก `fxComponentRegistry` ถูกสร้างเป็น primitive แบบสแตนด์อโลน รวมถึง `FxLookupComboBox` (lookup หลายคอลัมน์แบบ hosted) และ `FxLocalizationGallery` (เมทริกซ์พิสูจน์โลแคล EN/TH/JA/NE) ธีมมืดมาพร้อมทุก token — ตั้ง `data-theme="dark"` ที่ `<html>` ของหน้า (เทมเพลต Explorer มีสวิตช์ในตัว)

---

> เอกสารนี้แปลจากไฟล์อังกฤษต้นฉบับ [`readme.md`](readme.md) ตามคู่มือน้ำเสียง `references/thai-voice.md` — โค้ด token ค่า hex และชื่อเฉพาะคงไว้เป็นภาษาอังกฤษโดยตั้งใจ
