**English** · [ภาษาไทย](multiscript-typography.th.md)

# Multi-script typography for UI — the commonly-missing knowledge

_A foundation pillar for FxDesktop DS + the skill. Most design systems tune line
metrics for Latin and quietly break complex scripts. FxDesktop is Thai-first and
multi-script, so this is required knowledge, not an afterthought._

## The core problem: scripts stack on different numbers of vertical levels

Latin occupies a shallow vertical band (descender → baseline → x-height → ascender).
Many scripts **stack marks above and below** across several levels, so a line-box and
line-height tuned for Latin **clips or crowds** them. The fix is always two things:
(1) **generous, script-aware line-height**, and (2) a **face designed for that script**.

Think in "levels" (how many vertical tiers a single cluster can occupy):

### Thai — up to **4 levels** (the reference-hard case; our primary language)
A single Thai cluster can stack:
1. **Below baseline** — lower vowels (◌ุ ◌ู), phinthu.
2. **Baseline** — consonants + in-line vowels.
3. **Above** — upper vowels (◌ิ ◌ี ◌ึ ◌ื ◌ั).
4. **Top** — tone marks (◌่ ◌้ ◌๊ ◌๋) and thanthakhat (◌์), which ride **above** the upper vowel.
So consonant + upper vowel + tone mark = three tiers up, plus a lower vowel = **4 tiers**.
Thai also has **no spaces between words** (wrapping needs dictionary/ICU segmentation) and
**no capital letters**. → Body line-height must run **~+25% over English** (our set target)
so tone marks never collide with the descenders of the line above.

**The Thai "head" (หัว) — the reading-speed hint, analogous to Latin serifs:**
Most Thai letters begin with a small loop/circle (the *head*). It is the primary cue the
eye uses to parse letters quickly in running text.
- **Looped / "with head"** faces (Noto Sans Thai **Looped**, Sarabun, TH Sarabun; IBM Plex
  Sans Thai Looped) keep the heads as clear circles → **faster reading of long text**.
  → Use for **body / paragraphs / reading**. (Role parallel: Latin **serif/humanist** for reading.)
- **Loopless / "headless" (modern)** faces (Noto Sans Thai, IBM Plex Sans Thai loopless) reduce
  the head to a notch → cleaner, more geometric → **UI chrome, headers, display, small GUI
  labels, dense tables**. (Role parallel: Latin **geometric sans** for UI.)
- **Rule of thumb (user's):** *head = reading; headless = GUI / header / display.* Never ship
  long Thai body in a headless face — reading speed drops.

### Vietnamese — Latin base, **2-level stacked diacritics**
Tone mark **over** a vowel that already carries a diacritic (ế, ệ, ợ, ổ) → marks ride high and
low. Needs a face with correct Vietnamese mark positioning (Noto Sans, Be Vietnam Pro; IBM Plex
covers) and **a bit more ascender room / line-height** than plain Latin, or tone marks clip.

### Arabic — RTL, cursive, marks above/below
Connected letterforms with **contextual shaping** (isolated/initial/medial/final), optional
harakat marks above/below, and **right-to-left + bidi** layout. Needs a Naskh-style UI face
(Noto Sans Arabic, IBM Plex Sans Arabic), **generous line-height**, and **layout mirroring**
(RTL flips row direction, alignment, and directional icons). RTL is a whole layout concern,
not just a font swap — flag wherever it applies.

### Tamil — Brahmic, wide + tall clusters
Combining vowel signs attach **left, right, above, and below** the consonant; clusters get
**wide and tall**. Needs more advance width and line-height; use Noto Sans Tamil.

## Rules the DS + components must follow

1. **Never tune line-height for Latin alone.** Set a **reading line-height** that clears the
   tallest cluster of the primary script (Thai → +25% vs Latin). Expose **per-intent LH tokens**:
   `--fx-lh-reading` (generous) vs `--fx-lh-ui` (tighter, but still clears marks).
2. **Two font intents, chosen by role:**
   - **Reading** → looped/serif-aid face, generous LH — body, paragraphs, long text, cell text
     that's read.
   - **UI** → loopless/geometric face, tighter LH — labels, headers, buttons, tabs, table
     headers, ribbon, display.
3. **Monospace is Latin/numeric/code only** — never complex-script body (mono has no proper
   Thai/Arabic/Tamil shaping). Good for numbers, accounting, hex, JSON, source.
4. **Fallback chain:** primary face → per-script Noto (Thai Looped/Thai, JP, Devanagari,
   Arabic, Tamil, Vietnamese-capable Latin) → system. Wire as `fontFamilyFallback` (Flutter) /
   `font-family` stack (CSS/Jaspr).
5. **Test with worst-case strings**, not "Lorem ipsum":
   - Thai stacks: `ปิ๊ ก้ ญ ฿ ที่ น้ำ ฿1,234` (tone marks + upper/lower vowels).
   - Vietnamese: `Nghiệ Trường Điện ự ẩ ộ`.
   - Arabic (RTL): `مُحَمَّد ٱلْعَرَبِيَّة` with harakat.
   - Tamil: `நிlargeclusters க்ஷ் ணை`.
   Verify no clipping at the chosen line-height, in both light and dark.
6. **RTL scripts require layout mirroring** (Arabic/Hebrew) — direction, alignment, icon flips.
   Treat as a distinct capability the profile must declare.

## Mapping to our Noto set (decided)
- **Thai reading** → **Noto Sans Thai Looped** (head). **Thai UI** → **Noto Sans Thai** (headless).
- **Latin** → Noto Sans (Vietnamese-capable). **JP** → Noto Sans JP. **Nepali/Devanagari** →
  Noto Sans Devanagari. **Arabic** → Noto Sans Arabic (RTL). **Tamil** → Noto Sans Tamil.
- **Mono** → Roboto Mono / JetBrains Mono (numbers, code — never complex-script body).
- **Light theme default.** Reading roles carry `--fx-lh-reading` (+25%); UI roles `--fx-lh-ui`.

## Why this belongs in the skill
An agent generating FxDesktop UI in any language must (a) pick the right face by **role AND
script**, (b) apply the **reading vs UI line-height**, and (c) know Thai's looped/headless split
and RTL mirroring. This is exactly the knowledge most systems omit — so it is documented here as
a foundation pillar and will be a section in the skill's typography reference.
