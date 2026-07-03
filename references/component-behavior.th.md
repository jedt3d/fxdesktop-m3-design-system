**ภาษาไทย** · [English](component-behavior.md)

# พฤติกรรมคอมโพเนนต์ — ต่อแพลตฟอร์ม

สำหรับทุกตระกูลคอมโพเนนต์: ทำอะไร ทำงานอย่างไร และความคาดหวังด้านการออกแบบบนแต่ละแพลตฟอร์มเป้าหมาย "เดสก์ท็อป" = Flutter FxDesktop + Jaspr-เดสก์ท็อป + web-compact "มือถือ" = Flutter มือถือ + web-comfortable **ริบบอน ListBox Grid เป็นของเดสก์ท็อปเท่านั้น** ชุดตัวเลือกเต็มอยู่ใน `research/fxdesktop-knowledge-map.md` §3–§11

สัญลักษณ์: ✅ เรนเดอร์ตามเดิม · ⚙️ เรนเดอร์โดยเปลี่ยนความหนาแน่น/รูปแบบ · 🚫 ไม่เรนเดอร์ (ใช้ทางเลือกมือถือที่ระบุ)

## Forms
- **FxButton** — ✅ เดสก์ท็อป 28/34/42 filled/outlined/text; ⚙️ มือถือ 40/48/56 รัศมี 8 มักเต็มความกว้าง Hover = เลเยอร์ primary 8%; press = 14% + ขยับ 0.5px (เดสก์ท็อป) มี focus ring เสมอ
- **FxTextField / FxTextArea** — ✅ ทั้งคู่ ป้ายลอย, `reserveSupportingTextSpace` ทำให้แถวฟอร์มเรียงตรงกัน (สำคัญบนฟอร์มเดสก์ท็อปหนาแน่น; ยังใช้ได้บนมือถือ) รหัสผ่าน ตัวนับอักขระ ไอคอนหน้า/หลัง input mask มือถือ: ฟิลด์สูงขึ้น เป้าสัมผัสไอคอนล้าง/แสดงใหญ่ขึ้น
- **FxCheckBox** — ✅ ทั้งคู่; tristate (null = ก้ำกึ่ง) มือถือ: เป้าสัมผัสแถว 48px
- **FxLabel / FxStyledLabel** — ✅ ทั้งคู่ ใช้ฟอนต์ **reading** + `--fx-lh-reading` สำหรับข้อความยาว; แบบไม่มีหัว + `--fx-lh-ui` สำหรับคำบรรยาย

## Choice
- **FxRadioButton / FxRadioGroup** — ✅ ทั้งคู่; ค่าแบบ generic; แนวตั้ง/แนวนอน มือถือ: แถว 48px
- **FxPopupMenu** (ตัวเลือกตายตัว) — ✅ dropdown เดสก์ท็อป; ⚙️ มือถือ → เมนูเต็มกว้าง / bottom sheet สถานะ `emptyText`
- **FxComboBox** (แก้ไขได้ + autocomplete) — ✅ ทั้งคู่; `maxVisibleOptions`; callback แยก `onChange`/`onCommit`(blur/submit)/`onOptionSelected`
- **FxLookupComboBox** (lookup หลายคอลัมน์จาก DB) — ✅ overlay เดสก์ท็อป; ⚙️ มือถือ → หน้าค้นหาเต็มจอ รองรับ `FxLookupProvider` แบบ Map/Enum/Db
- **FxSlider** — ✅ ทั้งคู่; ค่าเดี่ยวหรือ **range** สองหัวจับ; `onChangeStart`/`onChangeEnd` มือถือ: หัวจับ/รางสัมผัสใหญ่ขึ้น
- **FxColorPicker** — ✅ ไดอะล็อกเดสก์ท็อป (จานสี + HSV + hex + no-color/cancel/apply); ⚙️ มือถือ → ตัวเลือกเต็มจอ เป็น null ได้

## Date / time
- **FxDateTimePicker** — ✅ ทั้งคู่; date/time/dateTime, null ได้ (× ล้าง) ขอบเขต first/last/current เดสก์ท็อป = ฟิลด์แบบปุ่ม + popover; มือถือ = ไดอะล็อก date/time เนทีฟของ M3

## Navigation
- **FxSegmentedButton** — ✅ ทั้งคู่ (ตัวเลือกโหมดแบบเลือกเดียว)
- **FxTabPanel** — ✅ แท็บขีดเส้นใต้เดสก์ท็อป; ⚙️ มือถือ → แท็บ primary/secondary ของ M3 ปัดได้
- **FxPagePanel / FxCardContainer** — ✅ ทั้งคู่ (คอนเทนเนอร์ดัชนีแบบ headless; ลูกที่ซ่อนยังคง mount อยู่)
- **FxDisclosureTriangle** — ✅ เดสก์ท็อป; ⚙️ มือถือ → รายการขยายได้ของ M3

## Containers / feedback
- **FxGroupBox** — ✅ กรอบมีชื่อเดสก์ท็อป; ⚙️ มือถือ → การ์ด outlined + หัวข้อส่วนของ M3
- **FxSeparator** — ✅ ทั้งคู่
- **FxProgressBar / FxProgressWheel** — ✅ ทั้งคู่ (เคารพ `prefers-reduced-motion`)

## Data (เดสก์ท็อปเท่านั้น)
- **FxListBox** — 🚫 มือถือ ตารางเรคคอร์ดเดสก์ท็อป: หัวจัดเรียงได้ เลือกเดี่ยว/หลาย (Ctrl/Cmd สลับ, Shift ช่วง) ไล่ด้วยคีย์บอร์ด **crosshair** แถว+คอลัมน์ที่แอ็กทีฟ ปรับขนาดคอลัมน์ + **ดับเบิลคลิก auto-fit** (จำกัด 50% → ตัดบรรทัดอัตโนมัติ) ความสูงแถวปรับตามการตัดบรรทัด แก้ไขในที่ (text/number/choice/boolean, Tab ไปเซลล์ถัดไป) **คัดลอก/วาง TSV** การตรวจสอบ (ขอบ+ไอคอน+tooltip) สีเซลล์ตามเงื่อนไข **แถบเปอร์เซ็นต์** checkbox โดยปริยาย จัดชิดขวาตัวเลขอัตโนมัติ ข้อความเซลล์มีสไตล์ สถานะ (ready/loading/empty/error) **undo** เชิงความหมาย *ทางเลือกมือถือ:* ลิสต์/รายละเอียดหรือการ์ดแก้ไขที่ออกแบบเฉพาะ — ไม่ใช่ตารางย่อส่วน แนวคิดการเรนเดอร์/แก้ไขเซลล์อาจเป็นแรงบันดาลใจได้
- **FxGrid** — 🚫 มือถือ กริดเชิงเซลล์: การเลือก none/cell/row/**range** ความลึกของการแก้ไข/auto-fit/การตรวจสอบเท่ากัน

## Layout
- **FxFlexLayout (+FxFlexItem) / FxGridLayout (+FxGridItem)** — ✅ ทั้งคู่ serialize เป็น generator ได้ (`FxLayoutSpec`) ใช้จัดหลายแผง (เดสก์ท็อป) และเรียงซ้อน (มือถือ)

## Ribbon (เดสก์ท็อปเท่านั้น)
- **FxRibbonToolbar** — 🚫 มือถือ, ⚠️ แท็บเล็ตต้องมีเวอร์ชัน *light* (อนาคต) เดสก์ท็อป: ปุ่มแอปพลิเคชัน + แถบแท็บ (รวม **แท็บตามบริบท** ที่มีสีเน้น) + แถบคำสั่งครบ **12 ชนิด** (large/medium/small/dropdown/split/medium-dropdown/medium-split/gallery/toggle/checkbox/separator/column-break) keytip, ย่อ/ขยาย, caption แปลตามตัว, registry ไอคอน *ทางเลือกมือถือ:* app bar + เมนู overflow / แถบล่าง อย่าเรนเดอร์ริบบอนบนโทรศัพท์
- **FxRibbonDesigner** — 🚫 มือถือ (เครื่องมือสร้าง) Tree + พรีวิวสด + inspector + JSON; แก้ไขโมเดล `.ribbon`
- **FxRibbonIconView** — แปลง `iconKey` (material/svg/png/placeholder) เป็น glyph

## Localization (ครอบทุกแพลตฟอร์ม)
- **FxLocalizationGallery** — พื้นผิวพิสูจน์ (EN/TH/JA/NE) ทุกคอมโพเนนต์ต้องเรนเดอร์ถูกต้องครบทั้งสี่ภาษา; ไทยใช้ฟอนต์ UI แบบไม่มีหัว + ฟอนต์อ่านแบบมีหัวพร้อมความสูงบรรทัดที่เพียงพอ ARB สำหรับ chrome, `FxLocalizedText` สำหรับข้อความโมเดล, สะพานแปล PO/POT + QA โลคัลไลเซชัน (key หาย / placeholder ไม่ตรง) RTL (ถ้าเพิ่มอาหรับ) ต้องมิเรอร์เลย์เอาต์

## Icon
- **FxIcon** — ตัวห่อ Material Symbols (Outlined) ตรงกับ Material Icons ของ Flutter ที่สุดบนเว็บ โหลด stylesheet ครั้งเดียว เป็นตัวช่วยเฉพาะเว็บ (Flutter ใช้ `Icons.*`)
