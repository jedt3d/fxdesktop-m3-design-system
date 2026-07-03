**ภาษาไทย** · [English](foundations.md)

# รากฐาน — อธิบายการ์ดตัวอย่าง

โฟลเดอร์ `guidelines/` เรนเดอร์การ์ดตัวอย่างภาพในแท็บ Design System (Colors, Type, Spacing, Shape, Brand) เอกสารนี้เป็นข้อมูลอ้างอิงไทย/อังกฤษว่าการ์ดแต่ละใบแสดงอะไร เพื่อให้อ่านรากฐานได้นอกตารางการ์ด ค่าต่างๆ เป็นค่าหลัก; ดูไฟล์โทเคนใน `tokens/`

## Colors (สี)
- **Primary — น้ำเงินแบรนด์** seed `#2563eb` → `primary` พร้อม `on-primary` (#FFF), `primary-container` (#DBEAFE), `on-primary-container` (#0F2D6B)
- **Surfaces — บันได tonal** ชั้นเกือบกลาง: background `#F6F7F9` → container-lowest (#FFF) → low → container → high → highest บวก outline-variant `#D1D5DB`
- **Status & accents** success `#16A34A`, warning `#B45309`, error `#DC2626`, tertiary (teal) `#0F766E`, secondary (เทา) `#475569`
- **โทเคนตาราง/กริด** header `#F3F4F6`, alt-row `#F9FAFB`, selection `#DBEAFE`, gridline `#D1D5DB`
- **จานสี tonal** seed ขยายเป็นโทน M3 10–95; บทบาทสว่างแมปกับโทน-40/90 มืดสลับเป็น 80/30 เปลี่ยน seed = สลับ ramp

## Type (ตัวอักษร)
- **Display & headline** — Noto Sans Thai (ไม่มีหัว) สำหรับชื่อหน้าต่างและตัวเลขเด่น
- **Title, body & label** — ตัวหลักของเดสก์ท็อป หนาแน่น 13–14px
- **Mono — ข้อมูลและโค้ด** — Roboto Mono สำหรับเซลล์ตัวเลข hex JSON คีย์ลัด
- **ไทย — มีหัว vs ไม่มีหัว** — มีหัว (การอ่าน) vs ไม่มีหัว (UI); ความสูงบรรทัดการอ่าน +25% เพื่อให้วรรณยุกต์ซ้อนไม่ชน

## Spacing (ระยะห่าง)
- **สเกลระยะห่าง** — ฐาน 8dp พร้อมตารางย่อย 4px สำหรับเดสก์ท็อป (2/4/6/8/10/12/16/20/24/32)
- **ความหนาแน่นคอนโทรล** — `FxControlSize` 28 / 34 / 42px (compact/regular/large); แถวตาราง 30px
- **โหมดความหนาแน่น** — `data-density` compact (28/34/42) vs comfortable (40/48/56) บนโทเคนเดียวกัน

## Shape (รูปทรง)
- **รัศมีมุม** — ริบบอน 2px คอนโทรล 4px เมนู 6px การ์ด 8px ใหญ่ 12px `full` สำหรับ chip/badge เท่านั้น
- **Elevation** — เงาแคบกระจายน้อย (ระดับ 1–5) สำหรับ overlay เท่านั้น; ความลึกอื่นมาจากชั้นพื้นผิว tonal

## Brand (แบรนด์)
- **Wordmark** — ไม่มีโลโก้ในซอร์ส วางชื่อด้วย Noto Sans Thai Bold โดยคำนำหน้า `Fx` เป็นสีน้ำเงินแบรนด์ อย่าประดิษฐ์โลโก้
