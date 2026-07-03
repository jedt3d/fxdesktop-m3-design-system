**English** · [ภาษาไทย](principles.th.md)

# Principles — the five ideas behind every FxDesktop decision

If you understand these five, the rest of the system is predictable. Each is a rule you
can hold a design against.

## 1. Density is intentional, not an accident
FxDesktop is built for a **mouse pointer (~1px precise)**, not a fingertip (~9mm). So
controls are 28/34/42px, radii are 2–4px, and body text is 13–14px — more content per
viewport, like every desktop OS (Windows Fluent, VS Code, the Office ribbon). This is a
**deliberate profile**, defensible under WCAG 2.5.8's 24px pointer minimum. Don't "fix" the
density by inflating it to mobile sizes.

## 2. Foundation is shared; metrics are swapped
Material 3 splits into **foundations** (colour roles, type scale, elevation, state layers,
motion — reused 100%) and **metrics** (touch-tuned sizes — the part we retune). Desktop and
mobile ride the *same* foundation; only the metric layer changes via `data-density`. This is
why the same button is correct on both — nothing is forked, nothing is overridden.

## 3. Thai-first, multi-script by design
Thai stacks up to four vertical levels, so line-height is **script-aware, never
Latin-tuned** (+25% for reading). The Thai "head" (loop) is a reading cue like a Latin
serif: **looped face for reading, headless for UI**. Mono is for numbers/code only — never
complex-script body. A screen that looks fine in English but clips tone marks in Thai is
**broken**, not "mostly done."

## 4. Keyboard + mouse are first-class
Every interactive control has a **2px focus ring**, hover/press state layers, and works from
the keyboard. Desktop affordances — tooltips, keytips, right-click, resize cursors, tab
traversal — are part of the component, not an afterthought. If you can't operate it without
a mouse, it's incomplete.

## 5. Don't invent components
The inventory is the 30 families in `fxComponentRegistry`, mirrored 1:1. A component with no
source counterpart is an invention consumers will trust and designers won't recognise. The
only additions are flagged web helpers (`FxIcon`, `FxFlexItem`, `FxGridItem`). Compose
screens from the existing set; if something is genuinely missing, propose it — don't
smuggle it in.

## The through-line
**Precise, dense, dependable.** A power-user tool that respects the operator's time and
screen space. Every token, component, and layout serves that: less chrome, more content,
nothing decorative, nothing surprising. When a choice is unclear, pick the option a
seasoned desktop operator would find *unremarkable* — that's usually right.

---

See it applied: [`do-and-dont.md`](do-and-dont.md) · start building: [`quickstart.md`](quickstart.md).
