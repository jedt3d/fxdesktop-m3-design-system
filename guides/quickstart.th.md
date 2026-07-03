**ภาษาไทย** · [English](quickstart.md)

# เริ่มใช้งานเร็ว — FxDesktop DS ใน 5 นาที

เส้นทางที่เร็วที่สุดจากศูนย์สู่หน้าจอ FxDesktop ที่ตรงแบรนด์ ดูฉบับเต็มที่ [`../readme.th.md`](../readme.th.md) และ [`../SKILL.md`](../SKILL.md)

## 1. ลิงก์ stylesheet ไฟล์เดียว
ทุกอย่าง — โทเคน ฟอนต์ (Noto CDN) สว่าง/มืด ความหนาแน่น — มาผ่านไฟล์เดียว

```html
<link rel="stylesheet" href="styles.css">
<!-- ไอคอน (ครั้งเดียวต่อหน้า) -->
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200">
```

## 2. เลือกความหนาแน่น (เดสก์ท็อปเป็นค่าเริ่มต้น)
ตั้ง `data-density` บนคอนเทนเนอร์ใดก็ได้ เดสก์ท็อป = เมาส์และคีย์บอร์ด; comfortable = สัมผัส

```html
<body data-density="compact">      <!-- เดสก์ท็อป: คอนโทรล 28/34/42px -->
<div  data-density="comfortable">  <!-- สัมผัส:    คอนโทรล 40/48/56px -->
```

## 3. ใช้โทเคน ไม่ใช้ค่าดิบ
สี ขนาด รัศมี ระยะห่าง ล้วนมาจาก CSS custom property

```css
.card {
  background: var(--md-sys-color-surface-container-lowest);
  border: 1px solid var(--md-sys-color-outline-variant);
  border-radius: var(--fx-radius-card);      /* 8px */
  color: var(--md-sys-color-on-surface);
  padding: var(--fx-space-7);                /* 16px */
}
.value { font-family: var(--fx-font-mono); } /* ตัวเลข/ข้อมูล */
```

## 4. วางคอมโพเนนต์
mount จาก bundle ที่คอมไพล์แล้วภายใต้ namespace ที่ `check_design_system` รายงาน (เช่น `window.FxDesktopDS_xxxxxx`) ทุกคอมโพเนนต์มี `.prompt.md` ข้างๆ พร้อมตัวอย่างการใช้

```html
<script src="_ds_bundle.js"></script>
<script type="text/babel">
  const { FxButton, FxTextField } = window.FxDesktopDS_xxxxxx;
  // <FxButton label="Save order" prominence="primary" icon="save" onClick={fn} />
</script>
```

## 5. เปลี่ยนเป็นธีมมืด
เพิ่ม `data-theme="dark"` บน `<html>` เพื่อธีมมืดคอนทราสต์ต่ำสไตล์ GitHub

```html
<html data-theme="dark">
```

## ดูต่อที่ไหน
- **เห็นทั้งหมดสด:** `ui_kits/component_harness/` (Kitchen Sink) — ทุกคอมโพเนนต์ พร้อมสวิตช์ความหนาแน่น / มืด / seed
- **เริ่มหน้าจอ:** คัดลอก `templates/<slug>/` (Explorer shell, data gallery, ribbon designer, mobile order)
- **เข้าใจเหตุผล:** [`principles.th.md`](principles.th.md) · เลี่ยงข้อผิดพลาด: [`do-and-dont.th.md`](do-and-dont.th.md)
- **ใช้จริง (Flutter/Jaspr):** [`../references/crosswalk.th.md`](../references/crosswalk.th.md)

## สามกฎที่ห้ามละเมิด
1. **ใช้โทเคน ไม่ใช้ hex** ถ้ามีโทเคน ให้ใช้
2. **ความหนาแน่นให้ตรงกับอินพุต** เดสก์ท็อปหนาแน่น (28/34/42) สำหรับเมาส์; สัมผัส (48) สำหรับนิ้ว อย่าปน
3. **ตัวอักษรเน้นไทย** ฟอนต์มีหัวสำหรับการอ่าน ไม่มีหัวสำหรับ UI ความสูงบรรทัด `+25%` สำหรับไทย ดู [`../research/multiscript-typography.th.md`](../research/multiscript-typography.th.md)
