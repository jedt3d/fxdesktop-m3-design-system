**English** · [ภาษาไทย](component-behavior.th.md)

# Component behavior — per platform

For every component family: what it does, how it behaves, and the design expectation on
each target platform. "Desktop" = Flutter FxDesktop + Jaspr-desktop + web-compact.
"Mobile" = Flutter mobile + web-comfortable. **Ribbon, ListBox, Grid are desktop-only.**
Full option sets live in `research/fxdesktop-knowledge-map.md` §3–§11.

Legend: ✅ render as-is · ⚙️ render with density/pattern change · 🚫 do not render (use the
noted mobile alternative).

## Forms
- **FxButton** — ✅ desktop 28/34/42 filled/outlined/text; ⚙️ mobile 40/48/56, radius 8, full-width common. Hover = 8% primary layer; press = 14% + 0.5px nudge (desktop). Focus ring always.
- **FxTextField / FxTextArea** — ✅ both. Floating label, `reserveSupportingTextSpace` keeps form rows aligned (critical on dense desktop forms; still valid on mobile). Password, char counter, prefix/suffix icons, input masks. Mobile: taller field, larger touch target for the clear/reveal icons.
- **FxCheckBox** — ✅ both; tristate (null = indeterminate). Mobile: 48px row hit target.
- **FxLabel / FxStyledLabel** — ✅ both. Use the **reading** font + `--fx-lh-reading` for long-form; headless + `--fx-lh-ui` for captions.

## Choice
- **FxRadioButton / FxRadioGroup** — ✅ both; generic value; vertical/horizontal. Mobile: 48px rows.
- **FxPopupMenu** (fixed choice) — ✅ desktop dropdown; ⚙️ mobile → full-width menu / bottom sheet of options. `emptyText` state.
- **FxComboBox** (editable + autocomplete) — ✅ both; `maxVisibleOptions`; distinct `onChange`/`onCommit`(blur/submit)/`onOptionSelected`.
- **FxLookupComboBox** (multi-column DB lookup) — ✅ desktop overlay; ⚙️ mobile → full-screen search page. Backed by Map/Enum/Db `FxLookupProvider`.
- **FxSlider** — ✅ both; single or two-thumb **range**; `onChangeStart`/`onChangeEnd`. Mobile: larger thumb / touch track.
- **FxColorPicker** — ✅ desktop dialog (palette + HSV + hex + no-color/cancel/apply); ⚙️ mobile → full-screen picker. Nullable.

## Date / time
- **FxDateTimePicker** — ✅ both; date/time/dateTime, nullable (× clear), first/last/current bounds. Desktop = button-like field + popover; mobile = native M3 date/time dialogs.

## Navigation
- **FxSegmentedButton** — ✅ both (single-select mode selector).
- **FxTabPanel** — ✅ desktop underline tabs; ⚙️ mobile → M3 primary/secondary tabs, swipeable.
- **FxPagePanel / FxCardContainer** — ✅ both (headless indexed containers; hidden children stay mounted).
- **FxDisclosureTriangle** — ✅ desktop; ⚙️ mobile → M3 expandable list item.

## Containers / feedback
- **FxGroupBox** — ✅ desktop titled frame; ⚙️ mobile → M3 outlined card + section header.
- **FxSeparator** — ✅ both.
- **FxProgressBar / FxProgressWheel** — ✅ both (respect `prefers-reduced-motion`).

## Data (DESKTOP-ONLY)
- **FxListBox** — 🚫 mobile. Desktop record table: sortable headers, single/multi selection (Ctrl/Cmd toggle, Shift range), keyboard traversal, **crosshair** active row+column, column resize + **double-click auto-fit** (50%-cap → auto-wrap), auto-wrap dynamic row height, inline edit (text/number/choice/boolean, Tab-to-next-cell), **TSV copy/paste**, validation (border+icon+tooltip), conditional cell color, **%-bars**, implicit checkbox, smart numeric right-align, styled cell text, states (ready/loading/empty/error), semantic **undo**. *Mobile alternative:* a purpose-built list/detail or editable card list — never a shrunk table. The cell-render/edit *concepts* may inspire it.
- **FxGrid** — 🚫 mobile. Cell-oriented grid: selection none/cell/row/**range**, same editing/auto-fit/validation depth.

## Layout
- **FxFlexLayout (+FxFlexItem) / FxGridLayout (+FxGridItem)** — ✅ both. Serializable to the generator (`FxLayoutSpec`). Use for multi-pane (desktop) and stacked (mobile) arrangements.

## Ribbon (DESKTOP-ONLY)
- **FxRibbonToolbar** — 🚫 mobile, ⚠️ tablet needs a *light* variant (future). Desktop: application button + tab strip (incl. **contextual tabs** with accent color) + command band with all **12 item types** (large/medium/small/dropdown/split/medium-dropdown/medium-split/gallery/toggle/checkbox/separator/column-break), keytips, collapse/expand, per-item localized captions, icon registry. *Mobile alternative:* app bar + overflow menu / bottom bar. Never render the ribbon on a phone.
- **FxRibbonDesigner** — 🚫 mobile (authoring tool). Tree + live preview + inspector + JSON; edits the `.ribbon` model.
- **FxRibbonIconView** — resolves an `iconKey` (material/svg/png/placeholder) to a glyph.

## Localization (cross-cutting, all platforms)
- **FxLocalizationGallery** — proof surface (EN/TH/JA/NE). Every component must render correctly in all four; Thai uses headless UI face + looped reading face with generous line-height. ARB for chrome, `FxLocalizedText` for model text, PO/POT translator bridge + localization QA (missing key / placeholder mismatch). RTL (if Arabic added) requires layout mirroring.

## Icon
- **FxIcon** — Material Symbols (Outlined) wrapper, closest web match to Flutter Material Icons. Load the stylesheet once. Web-only helper (Flutter uses `Icons.*`).
