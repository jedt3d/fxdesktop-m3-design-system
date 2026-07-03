# Contributing to FxDesktop DS · การมีส่วนร่วม

_English first, ภาษาไทยด้านล่าง._

## English

Thanks for helping improve FxDesktop DS. A few rules keep the system coherent.

### Ground rules
1. **Don't invent components.** The inventory is the 30 families in `fxComponentRegistry`.
   Need something new? Open an issue describing the source counterpart first. Web-only helpers
   (`FxIcon`, `FxFlexItem`, `FxGridItem`) are the only sanctioned additions and must be flagged.
2. **Tokens, not literals.** No hardcoded hex/size/radius that a token already defines. New
   tokens go in the right `tokens/*.css` file and are documented.
3. **Respect the layers.** Foundation is shared; desktop vs mobile differ only by the
   `data-density` metric layer. Don't override the foundation.
4. **Thai-first typography.** Any text work follows `references/thai-voice.md` and
   `research/multiscript-typography.md` — looped for reading, headless for UI, script-aware
   line-height. Test Thai in both themes.
5. **Bilingual docs.** English is canonical; add/update the `.th.md` parallel in the same PR.
   Keep section order aligned and the language switcher on line 1.

### Workflow
- Run `check_design_system` (or the compiler) until it reports **no issues** before opening a PR.
- Each component ships `<Name>.jsx` + `.d.ts` + `.prompt.md`, and its group has one `@dsCard` HTML.
- Update `CHANGELOG.md` under `[Unreleased]`.
- Keep files small; split large ones. Verify cards/kits render (no console errors).

### Stable vs experimental
Anything documented in `readme.md` + carrying a `.d.ts` is **stable API**. Items marked
"modeled-with-note" (Flutter-only behavior mocked on web) are **experimental** — expect change.

## ภาษาไทย

ขอบคุณที่ช่วยพัฒนา FxDesktop DS กฎไม่กี่ข้อช่วยให้ระบบสอดคล้องกัน

### กฎพื้นฐาน
1. **อย่าประดิษฐ์คอมโพเนนต์** รายการคือ 30 ตระกูลใน `fxComponentRegistry` ต้องการของใหม่? เปิด issue อธิบายคู่ในซอร์สก่อน ตัวช่วยเฉพาะเว็บ (`FxIcon`, `FxFlexItem`, `FxGridItem`) เป็นส่วนเพิ่มที่อนุญาตเท่านั้นและต้องระบุไว้
2. **ใช้โทเคน ไม่ใช่ค่าดิบ** ห้าม hex/ขนาด/รัศมีตายตัวที่โทเคนมีอยู่แล้ว โทเคนใหม่ไปไว้ในไฟล์ `tokens/*.css` ที่ถูกต้องและมีเอกสาร
3. **เคารพเลเยอร์** รากฐานใช้ร่วมกัน; เดสก์ท็อปกับมือถือต่างกันแค่เลเยอร์เมตริก `data-density` อย่าเขียนทับรากฐาน
4. **ตัวอักษรเน้นไทย** งานข้อความใดๆ ทำตาม `references/thai-voice.md` และ `research/multiscript-typography.md` — มีหัวสำหรับการอ่าน ไม่มีหัวสำหรับ UI ความสูงบรรทัดคำนึงถึงอักษร ทดสอบไทยทั้งสองธีม
5. **เอกสารสองภาษา** อังกฤษเป็นหลัก; เพิ่ม/อัปเดตไฟล์ `.th.md` คู่กันใน PR เดียวกัน รักษาลำดับส่วนให้ตรงและวางสวิตช์ภาษาที่บรรทัดแรก

### ขั้นตอน
- รัน `check_design_system` (หรือคอมไพเลอร์) จนรายงาน **ไม่มีปัญหา** ก่อนเปิด PR
- แต่ละคอมโพเนนต์มี `<Name>.jsx` + `.d.ts` + `.prompt.md` และกลุ่มมี `@dsCard` HTML หนึ่งใบ
- อัปเดต `CHANGELOG.md` ใต้ `[Unreleased]`
- รักษาไฟล์ให้เล็ก; แยกไฟล์ใหญ่ ตรวจว่าการ์ด/kit เรนเดอร์ได้ (ไม่มี console error)

### เสถียร vs ทดลอง
สิ่งที่บันทึกใน `readme.md` + มี `.d.ts` คือ **API เสถียร** รายการที่ระบุ "modeled-with-note" (พฤติกรรมเฉพาะ Flutter ที่ mock บนเว็บ) เป็น **ของทดลอง** — คาดว่าจะเปลี่ยน
