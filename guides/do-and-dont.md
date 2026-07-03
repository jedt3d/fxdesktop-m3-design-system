**English** · [ภาษาไทย](do-and-dont.th.md)

# Do & Don't — learn the system by contrast

The fastest way to internalise FxDesktop. Each pair is a real decision. When in doubt,
the left column is the house style.

## Density
- ✅ **Do** use 34px regular controls in desktop forms; pack related fields into a multi-pane inspector.
- 🚫 **Don't** inflate controls to 48–56px on desktop "to be safe" — that's the touch profile; it wastes the screen the operator paid for.
- ✅ **Do** switch to `data-density="comfortable"` for a genuine touch target.
- 🚫 **Don't** mix compact and comfortable controls in one view.

## Shape & elevation
- ✅ **Do** keep radii tight — 2px ribbon, 4px controls, 8px cards. Rectangular primary buttons.
- 🚫 **Don't** make primary buttons pill-shaped (`full` radius). Pills are for chips/badges only.
- ✅ **Do** use tonal surface tiers for depth; add a tight shadow only on overlays (menus, dialogs, dragged rows).
- 🚫 **Don't** float cards on soft mobile drop-shadows at rest.

## Colour
- ✅ **Do** reference roles: `var(--md-sys-color-primary)`, `var(--fx-grid-selection-bg)`.
- 🚫 **Don't** hardcode `#2563eb` or invent a new blue. Re-seed the palette instead.
- ✅ **Do** carry both themes; test in `data-theme="dark"`.
- 🚫 **Don't** use gradients, textures, or decorative imagery — the system is chrome, not photography.

## Typography (Thai-first)
- ✅ **Do** set long-form Thai in the **looped** reading face with `--fx-lh-reading` (+25%).
- 🚫 **Don't** set Thai paragraphs in the headless UI face — reading speed drops and marks crowd.
- ✅ **Do** use the mono face for numbers, totals, hex, and code.
- 🚫 **Don't** put Thai body text in mono (no proper shaping).
- ✅ **Do** test with stacked strings like `น้ำ ที่ ฿1,234` in both themes.

## Copy
- ✅ **Do** write terse, sentence-case labels: "New folder", "Save changes".
- 🚫 **Don't** Title-Case labels or add emoji to product copy.
- ✅ **Do** address the object: "Move to", "Paste from clipboard".
- 🚫 **Don't** write "You can move this to…".

## Interaction
- ✅ **Do** give every control a 2px focus ring and keyboard operation.
- 🚫 **Don't** ship hover-only affordances or remove the focus outline.
- ✅ **Do** use the ribbon / ListBox / Grid on desktop only.
- 🚫 **Don't** render the ribbon or a data grid on a phone — use the mobile alternative (app bar, list/detail).

## Components
- ✅ **Do** compose screens from the 30 registry families + flagged web helpers.
- 🚫 **Don't** invent a new primitive; propose it in `CONTRIBUTING.md` instead.

See the reasoning: [`principles.md`](principles.md) · patterns: [`composition-patterns.md`](composition-patterns.md).
