# Thai voice & terminology guide (การแปลและน้ำเสียงภาษาไทย)

_The reusable "translation skill" for FxDesktop DS — modeled on a `dart-author-voice`
style guide, but for Thai technical documentation. Follow this whenever producing a
`*.th.md` file or Thai UI copy so translations stay consistent, natural, and
professional. Pair with `research/multiscript-typography.md` for rendering rules._

## Goal
Natural, professional Thai technical writing — **not** stiff machine translation.
A Thai developer/designer should read it as if written by a Thai engineer, while a
bilingual reader can map every concept 1:1 to the English canonical doc.

## Canonical vs translated files
- English files are **canonical** (source of truth): `readme.md`, `SKILL.md`, `AGENTS.md`,
  `references/*`, `research/*`.
- Thai files are **parallel** with a `.th.md` suffix: `readme.th.md`, etc. (mirrors the
  user's own `README.md` + `README.zh-CN.md` convention in `everything-claude-code`).
- Both files carry a language switcher on line 1:
  `**ภาษาไทย** · [English](readme.md)` / `**English** · [ภาษาไทย](readme.th.md)`.
- Keep headings, tables, and section order aligned so the two read side by side.

## What STAYS in English (never translate)
- **Code identifiers:** component names (`FxButton`, `FxListBox`), token names
  (`--md-sys-color-primary`, `--fx-control-h`), CSS properties, file paths, class names
  (`DesktopTextField`), API terms (`useMaterial3`, `ColorScheme.fromSeed`).
- **Literal values:** hex colors (`#2563eb`), sizes (`28 / 34 / 42px`), numbers.
- **Established product/proper nouns:** Material 3, Flutter, Jaspr, Xojo, FxDesktop,
  Noto Sans Thai, Google Fonts, Material Symbols, WCAG.
- **Brand copy examples** shown as specimens (e.g. the button label `Save order`) — keep the
  English example, optionally gloss in parentheses.

## Terminology map (use consistently)
| English | Thai | Note |
|---|---|---|
| design system | ดีไซน์ซิสเทม / ระบบออกแบบ | ดีไซน์ซิสเทม on first use, then either |
| desktop | เดสก์ท็อป | |
| mouse + keyboard | เมาส์และคีย์บอร์ด | |
| component | คอมโพเนนต์ | standard transliteration |
| control | คอนโทรล | UI control |
| token | โทเคน (token) | keep English in parentheses on first use |
| dense / density | หนาแน่น / ความหนาแน่น | the defining desktop trait |
| typography | ไทโปกราฟี | |
| line-height | ความสูงบรรทัด | |
| ribbon toolbar | ริบบอนทูลบาร์ | |
| data grid / table | ตารางข้อมูล | |
| inspector | แผงตรวจสอบ (inspector) | |
| foundation | รากฐาน | design foundation |
| light / dark theme | ธีมสว่าง / ธีมมืด | |
| responsive | ปรับตามหน้าจอ (responsive) | |
| accessibility | การเข้าถึง (accessibility) | |
| localization | โลคัลไลเซชัน (localization) | |
| loop / "head" (Thai script) | หัว (ของตัวอักษร) | the reading cue |
| headless / loopless | ไม่มีหัว | for UI/display |

## Tone & mechanics
- **Register:** professional, concise, instructional — matches the DS's own "terse,
  tool-like" English voice. Avoid marketing fluff and avoid overly formal royal/legal Thai.
- **Pronouns:** avoid ผม/คุณ; address the concept, not the reader — like the English
  "address the object, not the user."
- **No emoji** in body copy (same rule as the English docs). Keep ⚠️ only where the English
  uses it for a substitution flag.
- **Spacing:** Thai has no inter-word spaces — do NOT insert spaces between Thai words. Use
  spaces only around embedded Latin/code tokens and at phrase boundaries where natural.
- **Numbers:** Arabic numerals (13–14px, 2563), not Thai digits, in technical contexts.
- **Sentence-final:** you may use ครับ-free declarative style (documentation, not speech).
- **Punctuation:** use standard `—`, `·`, `()` as in the English; no Thai-specific
  terminators needed.

## Rendering (tie to typography tokens)
- `.th.md` long-form is **reading** text → in a rendered site apply `--fx-font-reading`
  (Noto Sans Thai **Looped**, the "head" aids reading) with `--fx-lh-reading` (+~25%).
- Thai in **UI chrome** (headings, labels, tables) → `--fx-font-ui` (Noto Sans Thai,
  headless) with `--fx-lh-ui`.
- Never render Thai body in mono. See `research/multiscript-typography.md`.

## Checklist before shipping a Thai doc
1. Every code identifier / token / hex / proper noun left in English?
2. Terminology matches the table above throughout?
3. Section order + headings mirror the English canonical file?
4. Language switcher on line 1, pointing both ways?
5. No inserted spaces between Thai words; numerals Arabic?
6. Reads like a Thai engineer wrote it, not a translator?
