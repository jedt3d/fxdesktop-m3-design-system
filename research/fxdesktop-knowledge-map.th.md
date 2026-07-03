**ภาษาไทย** · [English](fxdesktop-knowledge-map.md)

# FxDesktop — แผนที่ความรู้ฉบับสมบูรณ์

_แผนที่โครงสร้างที่เชื่อถือได้ของเฟรมเวิร์ก FxDesktop บน Flutter (`FxDesktop/lib/src/`) อ่านจากซอร์สเป็นหลัก คู่กับ `fxdesktop-source-analysis.md` (ที่ครอบคลุม "ทำไม") ไฟล์นี้คือแคตตาล็อก: ทุกคอมโพเนนต์ enum โมเดลข้อมูล และบริการเฟรมเวิร์ก พร้อมชุดตัวเลือกที่เอเจนต์/ดีไซน์ซิสเทมต้องสร้างซ้ำ หมายเลขบรรทัดโดยประมาณ_

## 0. สถาปัตยกรรมโดยสังเขป

FxDesktop เป็น **ชุดคอมโพเนนต์ Flutter ที่เน้นเดสก์ท็อป + โมเดลการสร้างโค้ด** สามสิ่งที่ทำให้ไม่ธรรมดา:
1. **Generator ก่อน:** เกือบทุก widget/model เปิด **`toTemplateMap()`** / `toJson()` พร้อม `component`, `xojo_desktop_class`, `xojo_web_class` — ออกแบบให้ AI + generator สไตล์ Xojo ปล่อย/รับได้ ไม่ใช่แค่เรนเดอร์
2. **ความหนาแน่นเดสก์ท็อป + M3:** `FxTheme` ThemeExtension ทับ Material 3 (`useMaterial3`) พร้อม `FxControlSize` 28/34/42 รัศมี 4 สีตารางที่จูนแล้ว
3. **บริการเฟรมเวิร์ก:** **undo/redo เชิงความหมาย** ระดับแอป, **โลคัลไลเซชัน ARB** (EN/TH/JA/NE) พร้อม **สะพานแปล PO/POT** + QA โลคัลไลเซชัน และ abstraction **lookup-provider** สำหรับเซลล์ที่ผูกกับ DB

### แผนที่ไฟล์ซอร์ส (`lib/src/`)
- `fx_theme.dart` — `FxControlSize`, ส่วนขยาย `FxTheme` (โทเคน)
- `fx_components.dart` — `fxComponentRegistry`: `FxComponentDescriptor` 30 ตัว (id, ชื่อ, คลาส Xojo desktop/web, ระดับการรองรับ, หมายเหตุ)
- `fx_form_inputs.dart` — FxLabel, FxPopupMenu, FxComboBox
- `fx_input_decoration.dart` — `fxEffectiveHelperText()` (ตรรกะ reserve-supporting-space)
- `fx_choice_controls.dart` — FxRadioButton/Group (generic `<T>`), FxSlider (+ `.range`)
- `fx_datetime_controls.dart` — FxDateTimePicker (date/time/dateTime, nullable, delegate)
- `fx_utility_controls.dart` — FxColorPicker (ไดอะล็อก HSV), FxProgressBar, FxProgressWheel, FxSeparator
- `fx_styled_text.dart` — `FxStyledTextSpan`, FxStyledLabel
- `fx_navigation_containers.dart` — FxTabPanel, FxPagePanel, FxCardContainer
- `fx_navigation_controls.dart` — FxSegmentedButton, FxDisclosureTriangle
- `fx_layout.dart` — FxFlexLayout/FxGridLayout (+ โมเดล `FxLayoutSpec` ที่ serialize ได้)
- `fx_tables.dart` — FxListBox, FxGrid, FxLookupComboBox, ชนิดเซลล์, ตัวจัด mask (4636 บรรทัด — หัวใจ)
- `fx_lookup_provider.dart` — FxLookupProvider: Map/Enum/Db
- `fx_undo.dart` — FxUndoAction/Controller/Scope
- `fx_localizations.dart` + `l10n/*.arb` — FxDesktopLocalizations, ชนิด QA โลคัลไลเซชัน
- `fx_localized_text.dart` — FxLocalizedText (ข้อความโมเดลต่อโลแคลที่ serialize ได้)
- `fx_localization_gallery.dart` — FxLocalizationGallery (พื้นผิวพิสูจน์)
- `fx_ribbon_models.dart` — โมเดลข้อมูล `.ribbon` (2629 บรรทัด)
- `fx_ribbon_layout.dart` — เอนจินเลย์เอาต์ริบบอน (จัดวางแท็บ/กลุ่ม/ไอเทม + เมตริก)
- `fx_ribbon_toolbar.dart` — widget FxRibbonToolbar
- `fx_ribbon_designer.dart` — widget FxRibbonDesigner
- `fx_ribbon_icons.dart` — registry ไอคอน (svg/png/material/placeholder)
- `fx_ribbon_theme.dart` — FxRibbonThemeData / ความหนาแน่น

---

## 1. Theme (`fx_theme.dart`)
- **`FxControlSize`**: `compact(28)` / `regular(34)` / `large(42)` — ความสูงหน่วย logical-px
- **`FxTheme` ThemeExtension** (ค่าเริ่มต้น): `controlSize=regular`, `borderRadius=4`, `controlPadding=EdgeInsets.symmetric(horizontal:10)`, `gridLineColor=#D1D5DB`, `headerBackground=#F3F4F6`, `alternatingRowBackground=#F9FAFB`, `selectionBackground=#DBEAFE` มี `copyWith` + `lerp` (เคลื่อนไหวได้) `FxTheme.of(context)` ถอยไปค่าเริ่มต้น
- **ริบบอน** (`fx_ribbon_theme.dart`): `FxRibbonDensity` พร้อมความสูง expanded/collapsed/tabstrip ขนาดไอคอน รัศมี 2 เป้าขั้นต่ำ 24

## 2. Component registry (`fx_components.dart`)
`fxComponentRegistry` = `List<FxComponentDescriptor>` จำนวน **30** รายการ แต่ละตัว: `id` (เช่น `fx.text_field`), `name` (FxTextField), `xojoDesktopClass` (DesktopTextField), `xojoWebClass` (WebTextField), `supportLevel` (enum: comparable / …), `notes` `toTemplateMap()` สำหรับ generator รายการเต็ม: FxLabel, FxButton, FxCheckBox, FxTextField, FxTextArea, FxComboBox, FxPopupMenu, FxRadioButton, FxRadioGroup, FxDateTimePicker, FxSlider, FxSegmentedButton, FxTabPanel, FxPagePanel, FxCardContainer, FxDisclosureTriangle, FxColorPicker, FxProgressBar, FxProgressWheel, FxSeparator, FxStyledLabel, FxGroupBox, FxFlexLayout, FxGridLayout, FxListBox, FxGrid, FxLookupComboBox, FxLocalizationGallery, FxRibbonToolbar, FxRibbonDesigner, FxRibbonIconView

## 3. อินพุต — ชุดตัวเลือกเต็ม
**การตกแต่งร่วม:** `label` (ลอย), `hintText`, `helpText`, `errorText`, `enabled`, `isDense`, **`reserveSupportingTextSpace`** (บรรทัดช่วยเหลือว่างทำให้แถวฟอร์มเรียงตรง; รับรู้ตัวนับ) ลำดับ: error > helper > ช่องว่างสำรอง
- **FxLabel**: text, enabled (ทึบ 0.38 เมื่อปิด), softWrap, alignment, style
- **FxButton** (`DesktopButton`): prominence (primary/normal/quiet) × size (compact/regular/large), icon, disabled
- **FxTextField** (`DesktopTextField`): การตรวจสอบ, helper, อ่านอย่างเดียว, **รหัสผ่าน**, ข้อจำกัด, **ตัวนับอักขระ**, **mask ตอน commit**, ไอคอนหน้า/หลัง, requiredInput
- **FxTextArea** (`DesktopTextArea`): minLines/maxLines, การตรวจสอบ, ตัวนับ, การเลื่อนที่คาดเดาได้
- **FxPopupMenu** (`DesktopPopupMenu`): ตัวเลือกตายตัว, `emptyText`, ตัวป้องกันค่าใน options, ellipsis, isExpanded
- **FxComboBox** (`DesktopComboBox`): `options` autocomplete, `controller` ของตัวเอง/ภายนอก, `onChanged`/`onCommit`(blur/submit/เลือก)/`onOptionSelected`, `maxVisibleOptions`(6)
- **FxCheckBox** (`DesktopCheckBox`): value, tristate (null=ก้ำกึ่ง), enabled
- **FxRadioButton/Group<T>** (`DesktopRadio*`): ค่า generic; `FxRadioOption<T>{value,label,enabled}`; orientation แนวตั้ง/แนวนอน-ตัดบรรทัด; spacing
- **FxSlider** (`DesktopSlider`): value/min/max/divisions, `onChangeStart`/`onChanged`/`onChangeEnd`, valueLabel — **บวก `FxSlider.range`** (RangeValues, สองหัวจับ, callback ช่วง)
- **FxDateTimePicker** (`DesktopDateTimePicker`): mode date/time/dateTime, **nullable** (× ล้าง), firstDate/lastDate/currentDate, delegate `datePicker`/`timePicker` ที่ฉีดได้, ฟิลด์แบบปุ่ม, โหมด time คงส่วนวัน, ป้อนเวลาเน้นคีย์บอร์ด
- **FxColorPicker** (`DesktopColorPicker`): ปุ่ม swatch กะทัดรัด → **ไดอะล็อก**: จานสี 12 ช่อง + **slider HSV** (Hue 0–360, Sat/Value 0–1) + ฟิลด์ **RGB hex** พร้อมตรวจสอบ + พรีวิว + **No Color / Cancel / Apply**; `onChanged`/`onCommit`; delegate `picker` ที่ฉีดได้ จานสีเริ่มต้น: ดำ เทา ขาว แดง ส้ม เหลืองอำพัน เขียว ฟ้า น้ำเงิน ม่วง ชมพู ม่วงอมชมพู

## 4. Feedback / containers / static
- **FxProgressBar**: value/min/max, `normalizedValue`, 14px, รัศมีจากธีม
- **FxProgressWheel**: size(24)/strokeWidth(3), ไม่กำหนดค่า (indeterminate)
- **FxSeparator**: orientation แนวนอน/ตั้ง, ความหนา, สี (ค่าเริ่มต้น gridLine)
- **FxGroupBox**: คอนเทนเนอร์มีกรอบและชื่อ
- **FxStyledLabel** + **`FxStyledTextSpan`**: ช่วงข้อความสไตล์ผสม (bold/italic/สี/mono)

## 5. Navigation
- **FxTabPanel** (`DesktopTabPanel`): แท็บมองเห็น + ขีดเส้นใต้; ดัชนีควบคุม
- **FxPagePanel** (`DesktopPagePanel`): หน้าดัชนี headless (คง mount ไว้)
- **FxCardContainer**: กองการ์ดดัชนี headless (คู่กับตัวเลือกภายนอก)
- **FxSegmentedButton** (`DesktopSegmentedButton`): เซกเมนต์เชื่อมกันเลือกเดี่ยว
- **FxDisclosureTriangle**: ส่วนพับได้

## 6. Layout (`fx_layout.dart`) — ลึกกว่าตัวห่อ CSS
**โมเดลเลย์เอาต์ที่ serialize ได้** เต็มสำหรับ generator บวก widget:
- Enum: `FxXojoTarget`, `FxLayoutKind`, `FxFlexDirection`, `FxFlexWrap`, `FxJustifyContent`, `FxAlignItems`, `FxLayoutOverflow`, `FxTrackSizeType`
- Spec: `FxTrackSize`, `FxFlexItemSpec`, `FxGridPlacementSpec`, `FxLayoutSpec` (แปลง JSON ไปกลับสำหรับ codegen), manager `FxFlexLayoutManager`/`FxGridLayoutManager`
- Widget: `FxFlexLayout` + `FxFlexItem`; `FxGridLayout` + `FxGridPlacement`/`FxGridArea`

## 7. Tables (`fx_tables.dart`) — ดูการอ่านเชิงลึกใน `fxdesktop-source-analysis.md` §2
สรุปพื้นผิวโมเดล:
- **`FxColumnWidth`** sealed: fixed / fraction / remaining (JSON)
- **`FxCellType`** sealed: text / boolean / choice(options) / lookup(provider)
- **`FxListBoxColumn`**: id, caption, width, minWidth, alignment, editable, visible, sortable, type, lineWrap, supportStyledText, cellRenderer, hasActionButton/actionIcon/onActionPressed, inputMask
- **`FxListBoxRow`**: id, cells, enabled, height, rowTag
- พฤติกรรม **FxListBox**: ปรับขนาด + ดับเบิลแตะ **auto-fit** (จำกัด 50%→ตัดบรรทัด), **ตัดบรรทัด+ความสูงแถวไดนามิก**, โทน HSL **crosshair** แถว/คอลัมน์แอ็กทีฟ, แก้ในที่ (text/mask/choice/lookup/boolean), **Tab ไปเซลล์ถัดไป**, คลิปบอร์ด **Ctrl+C/V TSV**, **undo/redo**, validationErrors (ขอบ+ไอคอน+tooltip), cellBackgroundColorBuilder, **แถบเปอร์เซ็นต์**, checkbox โดยปริยาย (`"true"`/`"false"`), จัดชิดขวาตัวเลขอัจฉริยะ, จัดเรียงแถวใหม่, **สถานะตาราง** (ready/loading/empty/error), หัวตรึง, scrollbar คู่, focus ring, a11y semantics
- **FxGrid**: เพิ่มโหมดเลือก none/**cell/row/range** (`FxGridCellRange`), `showHeaders`, `cellTags`, ลงทะเบียน cell BuildContext สำหรับเรขาคณิตช่วง
- **FxLookupComboBox**: ตัวแก้เซลล์ lookup หลายคอลัมน์ใน overlay (initialValue, onCommit, onCancel)
- **`FxMaskTextInputFormatter`**: `#`=ตัวเลข `A`=ตัวอักษร `*`=อะไรก็ได้; `unmask`/`applyMask`

## 8. Lookup provider (`fx_lookup_provider.dart`)
- `FxLookupItem<K>{key, display, extraDetails?}`
- `FxLookupProvider<K>` แบบ abstract: `getDisplayValue(key)`, `getOptions(query)` (async กรองได้), `getLookupHeaders()`, `toJson()`
- การนำไปใช้: **`FxMapLookupProvider`** (แมปคงที่), **`FxEnumLookupProvider<Enum>`** (values + label ทางเลือก), **`FxDbLookupProvider`** (headers + recordMap + displayColumnIndex — lookup หลายคอลัมน์จาก DB ค้นได้ทุกคอลัมน์)

## 9. Undo/redo (`fx_undo.dart`) — undo เชิงความหมายระดับแอป
- **`FxUndoAction`**{label, apply, revert} + `FxUndoAction.batch` (apply ตามลำดับ, revert กลับด้าน)
- **`FxUndoController`** (ChangeNotifier): `commit`, **`commitValue<T>`** (ข้ามถ้าไม่เปลี่ยน), **`commitBatch`**, `undo`, `redo`, `clear`; `canUndo/canRedo`, `undoLabel/redoLabel`, `undoDepth/redoDepth`
- **`FxUndoScope`** (InheritedNotifier): ให้ controller; `.of` / `.maybeOf`
- ทุกการเปลี่ยนตาราง (แก้ วาง auto-fit) commit action ที่มี label — เชิงความหมาย ("Edit Status", "Paste Values", "Auto-fit Customer") ไม่ใช่ระดับคีย์ **ผู้นำไปใช้ต้องห่อแอปด้วย `FxUndoScope` เพื่อให้ undo ทำงาน**

## 10. โลคัลไลเซชัน — ARB + สะพาน PO + QA
- **`FxDesktopLocalizations`** (สร้างจาก `l10n/fx_desktop_{en,th,ja,ne}.arb`): สตริง **chrome** ในตัวทั้งหมด `fxDesktopLocalizationsOf(context)` (ถอยไป EN) ลงทะเบียน `FxDesktopLocalizations.delegate` ใน `MaterialApp`
- **โดเมนสตริง** ใน ARB (context key): hint ตัวเลือกวันที่/เวลา, ว่างของ popup/lookup, ไดอะล็อกเลือกสี (preview/hue/sat/value/hex/error/no-color/cancel/apply), **ตาราง** (ไม่มีเรคคอร์ด, โหลดผิดพลาด, label undo edit/paste/auto-fit, ฟีดแบ็กย้ายแถว, boolean checked/unchecked, semantics เซลล์, ต่อท้ายการตรวจสอบ), คัดลอกเมนูกริด, คำสั่ง designer + ฟิลด์ inspector + ชื่อชนิดไอเทม, ส่วนแกลเลอรี, **ริบบอน** (semantics toolbar, ไม่มีแท็บ, ย่อ/ขยาย, เปิดเมนู, เมนูว่าง, semantics กลุ่ม) และ **ชื่อแสดง 12 ชนิดไอเทมริบบอน**
- **`FxLocalizedText`** (`fx_localized_text.dart`): ข้อความ **โมเดล** ต่อโลแคลที่ serialize ได้ (fallback + ค่าตาม BCP-47; ลำดับ exact→lang-script→lang-region→language→fallback) ใช้กับ caption ของ designer/ริบบอนที่เดินทางผ่าน JSON
- **QA โลคัลไลเซชัน** (`fx_localizations.dart`): `FxLocalizationKey`(name, PO msgctxt), `FxLocalizationIssueCode` (missingLocale, missingKey, duplicateContext, invalidLocaleTag, **placeholderMismatch**, unknownPoContext, untranslatedEntry), `FxLocalizationIssue` บ่งถึง **สะพานแปล ARB↔PO/POT** (ARB เป็นแหล่งรันไทม์; PO/POT สำหรับนักแปล) พร้อมตรวจอัตโนมัติ
- **FxLocalizationGallery**: พื้นผิวพิสูจน์หน้าต่างเดียวที่สลับข้อความทุกคอมโพเนนต์ข้าม EN/TH/JA/NE ส่วน: form / choice / navigation / date-time-color / table / states / PO bridge

## 11. ริบบอน — โมเดล `.ribbon` เต็ม (`fx_ribbon_models.dart`)
- **`FxRibbonItemType`** (12): large, medium, small, dropdown, splitButton, mediumDropdown, mediumSplitButton, **gallery**, **toggle**, **checkBox**, **separator**, **columnBreak** แต่ละตัวมี `jsonValue`; `parse()` ยืดหยุ่น (รวม legacy `inribbongallery`) ตัวช่วย `isSeparator`/`isColumnBreak`; ไอเทม `hasMenu`/`isToggleLike`
- **`FxRibbonItem`**: caption, tag (command id คงที่), itemType, isEnabled, isToggleActive, tooltipText, **iconKey**, **keyTip**, menuItems, selectedMenuItemTag (gallery), semanticLabel และ **localizedCaptions/Tooltips/SemanticLabels** (แมปต่อโลแคล) factory ตามชนิด; `copyWith`, `toggled()`, `resolveCaption/Tooltip/SemanticLabel(locale)`, JSON เต็ม
- **`FxRibbonMenuItem`** (+ `.separator`): caption, tag, localizedCaptions, semanticLabel(+localized)
- **`FxRibbonGroup`**: id, caption(+localized), items, `findItem(tag)`
- **`FxRibbonTab`** + **`FxRibbonTab.contextual`**: caption(+localized), groups, keyTip; แบบ contextual เพิ่ม `contextGroup` + `accentColor` (รูปแบบ "Drawing Tools / Text Tools" ของ WPS)
- **`FxRibbonDefinition`** (ราก อยู่ท้ายไฟล์): tabs + ปุ่มแอปพลิเคชัน + ไอคอนฝัง; สตริง `.ribbon` (JSON) ไปกลับ
- **`FxRibbonEmbeddedIcon`** (svg/png, base64/data-URL) สำหรับ bundle `.ribbon` ในตัว
- **เอนจินเลย์เอาต์** (`fx_ribbon_layout.dart`): `FxRibbonLayout` คำนวณ `FxRibbonLaidTab/Group/Item` จาก `FxRibbonLayoutMetrics` (การจัดคอลัมน์ กอง small 3-ต่อคอลัมน์ การขึ้นคอลัมน์)
- **ไอคอน** (`fx_ribbon_icons.dart`): `FxRibbonIconKind` (material/svg/png/placeholder), `FxRibbonIconSource`, **`FxRibbonIconRegistry`** (แปลง `iconKey`→source), widget `FxRibbonIconView`
- **Widget**: `FxRibbonToolbar` (tabs, groups, ย่อ/ขยาย, แท็บตามบริบท, keytip, เมนู, gallery, a11y), `FxRibbonDesigner` (tree โครงสร้าง + พรีวิวสด + inspector + JSON; เพิ่ม tab/group/item, ลบ, ส่งออก JSON, พรีวิวโลแคล, สลับ contextual, keytip, command tag, ตัวเลือกชนิดไอเทม, tooltip, icon key, enabled/checked, caption ต่อโลแคล)

---

## 12. รายการช่องว่างรวม — เว็บ DS เทียบซอร์ส (คิว backlog)
นอกเหนือจาก `fxdesktop-source-analysis.md` §3 การอ่านเชิงลึกนี้เพิ่ม:
- **FxColorPicker**: ต้องมี **ไดอะล็อก HSV** เต็ม (จานสี + hue/sat/value + ตรวจ hex + no-color/cancel/apply) ไม่ใช่แค่ popover จานสี
- **FxSlider**: เพิ่มเวอร์ชัน **range** + `onChangeStart`
- **ริบบอน**: เพิ่ม **12 ชนิดไอเทม** (เรามี ~5) — โดยเฉพาะ gallery, toggle, checkbox, separator, mediumDropdown/mediumSplitButton; **แท็บตามบริบท** พร้อมสีเน้น; **keytip**; **ย่อ/ขยาย**; **caption ต่อโลแคล** ต่อไอเทม; **registry ไอคอน** (material/svg/png/placeholder)
- **ตัวออกแบบริบบอน**: เพิ่ม/ลบโหนด, ส่งออก JSON, พรีวิวโลแคล, แก้ contextual + keytip + command-tag + caption ต่อโลแคล
- **เลย์เอาต์**: เปิดแนวคิด spec ที่ serialize ได้ (`FxLayoutSpec`, track size, placement) อย่างน้อยในเอกสาร
- **บริการเฟรมเวิร์ก**: จำลอง **FxUndoScope** (undo เชิงความหมาย) + **โลคัลไลเซชัน** (สะพาน ARB/PO, EN/TH/JA/NE, QA) เป็นแนวคิดชั้นหนึ่งของ DS/สกิล — แม้เว็บจะ mock ไว้
- **Lookup**: `FxLookupComboBox` + provider Map/Enum/**Db หลายคอลัมน์**
- **ทุกที่**: รักษา `toTemplateMap()`/ชื่อคลาส Xojo; `reserveSupportingTextSpace` บนทุกอินพุต

## 13. หมายเหตุแพลตฟอร์ม (ตามผู้ใช้)
- **ListBox, Grid, ริบบอน = เดสก์ท็อปเท่านั้น** ไม่เรนเดอร์บนมือถือ แนวคิดการเรนเดอร์/แก้ไขเซลล์อาจเป็นเมล็ดพันธุ์ให้ดีไซน์มือถือแยกภายหลัง ไม่ใช่ด้วยการย่อคอนโทรลเหล่านี้
- **ริบบอนตามบริบท / ริบบอน tablet-light** (สไตล์ HarmonyOS/WPS) = เวอร์ชันอนาคตที่จะสำรวจ ไม่ใช่ตอนนี้
- รูปแบบ serialization/generator และการแมป Xojo สำคัญเพราะ FxDesktop มุ่ง **Flutter (มือถือ→เดสก์ท็อป) → Jaspr → Web**; รักษาชื่อ/JSON ให้คงที่ข้ามแพลตฟอร์ม
