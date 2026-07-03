**ภาษาไทย** · [English](fxdesktop-source-analysis.md)

# วิเคราะห์ซอร์ส FxDesktop — "ทำไม" เบื้องหลังการออกแบบใหม่

_อ่านจาก `FxDesktop/lib/src/` (Flutter) โดยตรง นี่คือความจริงพื้นฐานที่คอมโพเนนต์ของดีไซน์ซิสเทม + เอกสารอ้างอิงสกิลต้องเข้ารหัสไว้ หมายเลขบรรทัดอ้างอิงซอร์ส ณ เวลาที่อ่าน_

---

## 1. ทำไมคอนโทรลอินพุตทั่วไปจึงถูกออกแบบใหม่ (และชุดตัวเลือกเต็ม)

ทุกอินพุตของ FxDesktop เป็นการปรับ **หนาแน่นสำหรับเดสก์ท็อป รับรู้แถวฟอร์ม** ของคอนโทรล Material/Xojo การออกแบบใหม่ไม่ใช่เรื่องผิวเผิน — มันแก้ปัญหาฟอร์มเชิงธุรกิจจริง

### สัญญาการตกแต่งร่วม (ทุกอินพุต)
ซอร์ส: `fx_input_decoration.dart`, `fx_form_inputs.dart`
- `label` (ลอย), `hintText` (placeholder), `helpText`, `errorText`, `enabled`, `isDense: true` (ความหนาแน่นเดสก์ท็อป — เหตุผลที่ความสูงลดเหลือ 28–34px)
- **`reserveSupportingTextSpace`** — นวัตกรรมหลักของเดสก์ท็อป `fxEffectiveHelperText()` คืนบรรทัดช่วยเหลือว่างหนึ่งบรรทัดเมื่อไม่มี help/error เพื่อให้ **ฟิลด์ในแถวเรียงตรงกันแนวตั้ง** แม้บางฟิลด์แสดงข้อความตรวจสอบ รับรู้ตัวนับด้วย (`hasCounter`) ถ้าไม่มีสิ่งนี้ ฟอร์มหนาแน่นจะกระโดดตอน error ปรากฏ/หาย
- **ลำดับความสำคัญ** help/error: error แทนที่ help; พื้นที่สำรองถูกระงับเมื่อตัวนับใช้บรรทัดนั้น

### FxPopupMenu (ตัวเลือกตายตัว — `DesktopPopupMenu`)
- `options`, `selectedValue`, `onChanged`, `emptyText` (ข้อความเฉพาะเมื่อไม่มีตัวเลือก) ตัวป้องกันที่แสดงค่าเฉพาะเมื่ออยู่ใน `options` จริง, `isExpanded`, ellipsis สำหรับรายการยาว
- ทำไม: ตัวเลือก *ตายตัว* ไม่พิมพ์อิสระ พร้อมสถานะว่างชัดเจน — เทียบเท่า Xojo

### FxComboBox (แก้ไขได้ + autocomplete — `DesktopComboBox`)
- `options` (แหล่ง autocomplete), `value`/`controller` (ของตัวเองหรือภายนอก), **callback สามตัวแยกกัน**: `onChanged` (ต่อคีย์), `onCommit` (blur/submit/เลือก), `onOptionSelected` (เลือกจากลิสต์) ความหมาย commit ตอน blur สะท้อน Xojo
- `maxVisibleOptions` (ค่าเริ่มต้น 6) จำกัดความสูง dropdown; ตัวกรองเป็น `contains` ไม่สนตัวพิมพ์
- ทำไม: การป้อนข้อมูลเดสก์ท็อปต้องมีทั้ง type-ahead *และ* ข้อความอิสระ พร้อมจังหวะ "commit" ชัดเจนสำหรับการตรวจสอบ/lookup

### FxSlider (`DesktopSlider`) — มีเวอร์ชัน RANGE
ซอร์ส: `fx_choice_controls.dart`
- เดี่ยว: `value`, `min`, `max`, `divisions`, `onChanged`, **`onChangeStart`**, `onChangeEnd`, `valueLabel`
- **`FxSlider.range`**: `RangeValues rangeValue`, `onRangeChanged`, `onChangeStartRange`, `onChangeEndRange` — slider ช่วงสองหัวจับ _(เวอร์ชัน React ของเราขาด range + onChangeStart — ต้องอัปเกรด)_

### FxRadioGroup / FxRadioButton
- `FxRadioOption<T>{value,label,enabled}`, `orientation` (แนวตั้ง/แนวนอน-ตัดบรรทัด), `spacing`, ค่าแบบ generic `<T>`, เปิด/ปิดต่อตัวเลือก

### FxDateTimePicker (`DesktopDateTimePicker`)
ซอร์ส: `fx_datetime_controls.dart`
- `mode`: date / time / dateTime `nullable` (แสดง **ล้าง (×)** เมื่อมีค่า) ขอบเขต `firstDate`/`lastDate`/`currentDate`, `helpText`/`errorText`/`reserveSupportingTextSpace`
- **delegate `datePicker`/`timePicker` ที่ฉีดได้** (สำหรับเทสต์/ตัวเลือกกำหนดเอง) เรนเดอร์เป็นฟิลด์แบบปุ่ม `InputDecorator` ไม่ใช่กล่องข้อความดิบ โหมด time คงส่วนวันที่ ตัวเลือกเวลาเปิดในโหมด `inputOnly` (เน้นคีย์บอร์ด)

### รูปแบบ serialization (generator ก่อน)
คอนโทรลหลายตัวเปิด **`toTemplateMap()`** พร้อม `component`, `xojo_desktop_class`, `xojo_web_class` และ props ทั้งหมด — เพราะ FxDesktop เป็น **ตัวสร้างโค้ด / เครื่องมือออกแบบ** ไม่ใช่แค่ชุด widget ดีไซน์ซิสเทม + สกิลต้องรักษาชื่อเหล่านี้และรูปแบบ JSON

---

## 2. FxListBox — ตารางเชิงธุรกิจ (อ่านทีละบรรทัด)

ซอร์ส: `fx_tables.dart` (4636 บรรทัด) นี่คือหัวใจ `FxListBox` = ตารางเรคคอร์ดเชิงแถว (`DesktopListBox`/`WebListBox`); `FxGrid` = กริดเชิงเซลล์ (`DesktopGrid`)

### โมเดลคอลัมน์ — `FxListBoxColumn`
- `id`, `caption`, `width` (**`FxColumnWidth.fixed|fraction|remaining`** — กลยุทธ์ขนาดแบบ sealed, serialize JSON ได้), `minWidth` (ค่าเริ่มต้น 48), `alignment` (leading/center/trailing)
- `editable`, `visible`, `sortable`
- **`type`: `FxCellType`** sealed — `text` / `boolean` (checkbox ในเซลล์) / `choice(options)` (ตัวแก้ dropdown) / `lookup(provider)` (ตัวแก้ lookup จาก DB พร้อมค่าแสดง)
- **`lineWrap`** — ตัดบรรทัดข้อความยาวอัตโนมัติ (ความสูงแถวโตตาม; แทนที่ได้ตอนรันไทม์)
- **`supportStyledText`** — rich text ในเซลล์: ทั้งแท็ก `<b>/<i>/<u>` และ markdown `**bold** *italic* ~underline~` (`_parseStyledText`)
- **`cellRenderer`** — ตัวสร้างกำหนดเอง `(context,rowId,colId,value,isSelected,isHovered)`
- **`hasActionButton` / `actionIcon` / `onActionPressed`** — ปุ่ม ellipsis/action ในตัวแก้เซลล์ (เช่น เปิดไดอะล็อกเลือก)
- **`inputMask`** — `#`=ตัวเลข, `A`=ตัวอักษร, `*`=อะไรก็ได้ (`FxMaskTextInputFormatter` พร้อม `unmask`/`applyMask`)

### โมเดลแถว — `FxListBoxRow`
- `id`, `cells` (แมปตาม column id), `enabled`, `height` ต่อแถว, `rowTag` (metadata)

### พฤติกรรม (การออกแบบใหม่ที่ทำให้ "เชิงธุรกิจ")
1. **การกำหนดขนาดคอลัมน์:** fixed/fractional/remaining; ลากที่จับขอบหัว 8px (เคอร์เซอร์ `resizeLeftRight`) เพื่อปรับขนาด; **ดับเบิลแตะที่จับเพื่อ auto-fit**
2. **Auto-fit** (`_autoFitColumn`): วัดหัว (w600 +16, +20 ถ้า sortable) และทุกเซลล์ (`TextPainter`) เอาค่าสูงสุด +4 จำกัด `[minWidth, 1000]` **ถ้าความกว้างที่ต้องการเกิน 50% ของ viewport จะจำกัดที่ 50% และเปิด `lineWrap` อัตโนมัติ** สำหรับคอลัมน์นั้น รวมกับ undo
3. **ตัดบรรทัดอัตโนมัติ + ความสูงแถวไดนามิก** (`_getRowHeight`): คอลัมน์ที่ตัดบรรทัดวัดข้อความที่ความกว้างคอลัมน์และขยายแถว; รองรับ styled text ในการวัด
4. **crosshair highlight** (`_getHighlightCellColor`): **ทั้งแถวและคอลัมน์** ของเซลล์ที่เลือกได้โทนสไตล์ Excel — สีฐานเลื่อนไปทาง hue หลักถ้าใกล้เทา saturation +0.20 lightness ขยับเล็กน้อย นี่คือ "คอลัมน์/แถวที่สัมพันธ์กับเซลล์ที่เลือก" แถว/คอลัมน์แอ็กทีฟยังได้ขอบ (`_borderDecoration`)
5. **การแก้ไขเซลล์:** ดับเบิลคลิกหรือ Enter เพื่อแก้ ตัวแก้สลับตาม `type`: `TextField` masked/ธรรมดา, dropdown `choice`, combo `lookup` (ใน Overlay ส่วนกลาง), boolean = checkbox โดยตรง **Tab commit แล้วไปเซลล์ที่แก้ได้ถัดไป** (ข้าม boolean; ขึ้นแถวใหม่) ผ่าน `_commitAndMoveToNext` Escape ยกเลิก การเลื่อนยกเลิกการแก้ Blur commit
6. **การเลือก:** none / เดี่ยว / หลาย หลายรองรับ **Ctrl/Cmd-คลิกสลับ** และ **Shift-คลิกช่วง** คีย์บอร์ด: ↑/↓, Home/End เลื่อนการเลือก (ข้ามแถวที่ปิด); Shift+ลูกศรขยาย
7. **คลิปบอร์ด:** **Ctrl+C** คัดลอกแถวที่เลือกเป็น TSV; **Ctrl+V** วาง TSV ลงเซลล์ที่แก้ได้เริ่มจากที่เลือก (หลายแถว/คอลัมน์ แปลง boolean) เป็น **undo batch เดียว**
8. **Undo/redo:** ทุกการเปลี่ยน (แก้ วาง auto-fit) commit `FxUndoAction` ไป `FxUndoScope` พร้อม label ที่แปลแล้ว
9. **การตรวจสอบ:** `validationErrors[rowId][colId]` → ขอบเซลล์แดง 1.5px + ไอคอน error + tooltip
10. **การจัดรูปแบบตามเงื่อนไข:** `cellBackgroundColorBuilder(rowId,colId,value)` ผสมทับการเลือก
11. **แถบเปอร์เซ็นต์:** ค่าเซลล์ที่ลงท้าย `%` เรนเดอร์แถบ progress หลัก 5px ที่ก้นเซลล์ (`_parsePercentage`)
12. **checkbox โดยปริยาย:** เซลล์ที่มีค่าสตริง `"true"`/`"false"` เรนเดอร์ checkbox อัตโนมัติแม้ไม่มีคอลัมน์ boolean (`_isImplicitCheckbox`)
13. **การจัดแนวอัจฉริยะ:** คอลัมน์ตัวเลขชิดขวาอัตโนมัติแม้ประกาศ leading (`_isNumericColumn`/`_getResolvedAlignment`)
14. **การจัดเรียงแถวใหม่:** `allowRowReordering` แทรกคอลัมน์ที่จับลาก; `Draggable`/`DragTarget` ตรวจจับวางบน/ล่างพร้อมตัวชี้ drop 2.5px; `onRowReordered(old,new)`
15. **สถานะตาราง:** `ready` / `loading` (spinner) / `empty` (placeholder) / `error` (ไอคอน + ข้อความ) — เป็นชั้นหนึ่ง แทนที่ widget placeholder ได้
16. **Chrome:** หัวตรึง (`pinnedRowCount: 1`), scrollbar โต้ตอบคู่, focus ring (ขอบหลัก 1.5px เมื่อโฟกัส), พื้นแถวสลับสี, ไฮไลต์แถว hover
17. **A11y:** `Semantics` ต่อเซลล์พร้อม label แถว/คอลัมน์/ค่า; หัวประกาศ sortable + ทิศทางการจัดเรียง
18. **Generator:** `toTemplateMap()` ส่งออก `FxListBox` + ชื่อคลาส Xojo + JSON คอลัมน์/แถวเต็ม

### FxGrid — พี่น้องเชิงเซลล์
- โหมดการเลือก: **none / cell / row / range** (`FxGridCellRange{startRow,startCol,endRow,endCol}`)
- โมเดล column/row/type, auto-fit, styled text, mask, การตรวจสอบ, จัดเรียงใหม่ เหมือนกัน
- ลงทะเบียน `BuildContext` ของแต่ละเซลล์ (`_GridCellWrapper`) เพื่อให้การเลือกช่วงคำนวณเรขาคณิตได้ สวิตช์ `showHeaders` metadata `cellTags` ต่อเซลล์

---

## 3. สิ่งที่ React DS ปัจจุบันขาดเทียบกับซอร์ส (คิว backlog อัปเกรด)

คอมโพเนนต์ของเราเป็นฉบับแรกที่ดีแต่ **บาง** เทียบกับซอร์ส เพื่อให้ "รวมทุกตัวเลือก" คอมโพเนนต์เว็บต้องเพิ่มสิ่งเหล่านี้:

**อินพุต**
- `reserveSupportingTextSpace` บนอินพุต *ทุกตัว* (เรามีบางตัว) — สำคัญต่อการเรียงแถวฟอร์ม
- FxComboBox: `maxVisibleOptions`, รองรับ controller ภายนอก, โมเดล commit 3 callback
- **FxSlider: เวอร์ชัน range + `onChangeStart`**
- FxDateTimePicker: ปุ่มล้าง `nullable`, `firstDate/lastDate/currentDate`

**FxListBox / FxGrid (ตัวใหญ่)**
- การกำหนดขนาด `FxColumnWidth` fixed/fraction/remaining
- **ปรับขนาด** คอลัมน์ (ลากที่จับ) + **ดับเบิลแตะ auto-fit** (จำกัด 50% → ตัดบรรทัด)
- **ตัดบรรทัด + ความสูงแถวไดนามิก**
- ไฮไลต์ **crosshair** แถว/คอลัมน์แอ็กทีฟ
- ชนิดเซลล์: ตัวแก้ **choice** dropdown + **lookup** (เรามีแค่ text/boolean)
- การไล่แก้ **Tab ไปเซลล์ถัดไป**; กฎ commit Escape/blur/scroll
- **คัดลอก/วาง TSV**, **undo/redo**, **error การตรวจสอบ**, **พื้นหลังตามเงื่อนไข**, **แถบเปอร์เซ็นต์**, **checkbox โดยปริยาย**, **จัดแนวตัวเลขอัจฉริยะ**
- **จัดเรียงแถวใหม่**, **สถานะตาราง** (loading/empty/error), หัวตรึง + focus ring
- `inputMask`, `supportStyledText`, `cellRenderer`, **ปุ่ม action** ในเซลล์
- FxGrid: การเลือก cell/row/**range**

**ทุกที่**
- รักษารูปแบบ `toTemplateMap()`/`toJson()` + ชื่อคลาส Xojo ในเอกสาร (generator ก่อน)
- แนวคิด undo scope (`FxUndoScope`) — บันทึกเป็นรูปแบบแม้เว็บจะ mock ไว้

---

## 4. นัยต่อแผน

- **Kitchen Sink** ต้องใช้ฟีเจอร์ ListBox/Grid เหล่านี้อย่างชัดเจน (ปรับขนาด auto-fit crosshair แก้ในที่ด้วย choice/lookup วาง ตรวจสอบ แถบ% จัดเรียงใหม่ สถานะ) — นั่นคือสิ่งที่ทำให้เป็น "หลักฐานจริง"
- **เอกสารอ้างอิงสกิล** `component-catalog-fx.md` ต้องบันทึกทุกตัวเลือกข้างต้นพร้อมรูปแบบ JSON/generator
- ตามผู้ใช้: **ListBox และริบบอนเป็นของเดสก์ท็อปเท่านั้น** — ไม่เรนเดอร์บนมือถือ แนวคิดการเรนเดอร์/แก้ไขเซลล์ของ ListBox อาจเป็นแรงบันดาลใจให้ดีไซน์มือถือแยกภายหลัง แต่ไม่ใช่ด้วยการย่อคอนโทรลนี้
