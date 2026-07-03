**English** · [ภาษาไทย](fxdesktop-knowledge-map.th.md)

# FxDesktop — complete knowledge map

_Authoritative structural map of the FxDesktop Flutter framework (`FxDesktop/lib/src/`),
read source-first. Companion to `fxdesktop-source-analysis.md` (which covers the "why").
This file is the catalog: every component, enum, data model, and framework service, with
the option sets an agent/DS must reproduce. Line refs approximate._

## 0. Architecture at a glance

FxDesktop is a **desktop-first Flutter component suite + code-generation model**. Three things make it unusual:
1. **Generator-first:** almost every widget/model exposes **`toTemplateMap()`** / `toJson()` with `component`, `xojo_desktop_class`, `xojo_web_class` — it's designed to be emitted/consumed by AI + Xojo-style generators, not just rendered.
2. **Desktop density + M3:** a `FxTheme` ThemeExtension over Material 3 (`useMaterial3`) with `FxControlSize` 28/34/42, radius 4, tuned table colors.
3. **Framework services:** app-level **semantic undo/redo**, **ARB localization** (EN/TH/JA/NE) with a **PO/POT translator bridge** + localization QA, and a **lookup-provider** abstraction for DB-backed cells.

### Source file map (`lib/src/`)
- `fx_theme.dart` — `FxControlSize`, `FxTheme` extension (tokens).
- `fx_components.dart` — `fxComponentRegistry`: 30 `FxComponentDescriptor`s (id, name, Xojo desktop/web class, support level, notes).
- `fx_form_inputs.dart` — FxLabel, FxPopupMenu, FxComboBox.
- `fx_input_decoration.dart` — `fxEffectiveHelperText()` (reserve-supporting-space logic).
- `fx_choice_controls.dart` — FxRadioButton/Group (generic `<T>`), FxSlider (+ `.range`).
- `fx_datetime_controls.dart` — FxDateTimePicker (date/time/dateTime, nullable, delegates).
- `fx_utility_controls.dart` — FxColorPicker (HSV dialog), FxProgressBar, FxProgressWheel, FxSeparator.
- `fx_styled_text.dart` — `FxStyledTextSpan`, FxStyledLabel.
- `fx_navigation_containers.dart` — FxTabPanel, FxPagePanel, FxCardContainer.
- `fx_navigation_controls.dart` — FxSegmentedButton, FxDisclosureTriangle.
- `fx_layout.dart` — FxFlexLayout/FxGridLayout (+ serializable `FxLayoutSpec` model).
- `fx_tables.dart` — FxListBox, FxGrid, FxLookupComboBox, cell types, mask formatter (4636 lines — the core).
- `fx_lookup_provider.dart` — FxLookupProvider: Map/Enum/Db.
- `fx_undo.dart` — FxUndoAction/Controller/Scope.
- `fx_localizations.dart` + `l10n/*.arb` — FxDesktopLocalizations, localization QA types.
- `fx_localized_text.dart` — FxLocalizedText (serializable per-locale model text).
- `fx_localization_gallery.dart` — FxLocalizationGallery (proof surface).
- `fx_ribbon_models.dart` — the `.ribbon` data model (2629 lines).
- `fx_ribbon_layout.dart` — ribbon layout engine (laid-out tabs/groups/items + metrics).
- `fx_ribbon_toolbar.dart` — FxRibbonToolbar widget.
- `fx_ribbon_designer.dart` — FxRibbonDesigner widget.
- `fx_ribbon_icons.dart` — icon registry (svg/png/material/placeholder).
- `fx_ribbon_theme.dart` — FxRibbonThemeData / density.

---

## 1. Theme (`fx_theme.dart`)
- **`FxControlSize`**: `compact(28)` / `regular(34)` / `large(42)` — logical-px heights.
- **`FxTheme` ThemeExtension** (defaults): `controlSize=regular`, `borderRadius=4`, `controlPadding=EdgeInsets.symmetric(horizontal:10)`, `gridLineColor=#D1D5DB`, `headerBackground=#F3F4F6`, `alternatingRowBackground=#F9FAFB`, `selectionBackground=#DBEAFE`. Has `copyWith` + `lerp` (animatable). `FxTheme.of(context)` falls back to defaults.
- **Ribbon** (`fx_ribbon_theme.dart`): `FxRibbonDensity` with expanded/collapsed/tabstrip heights, icon sizes, radius 2, min target 24.

## 2. Component registry (`fx_components.dart`)
`fxComponentRegistry` = `List<FxComponentDescriptor>` of **30** entries. Each: `id` (e.g. `fx.text_field`), `name` (FxTextField), `xojoDesktopClass` (DesktopTextField), `xojoWebClass` (WebTextField), `supportLevel` (enum: comparable / …), `notes`. `toTemplateMap()` for generators. Full list: FxLabel, FxButton, FxCheckBox, FxTextField, FxTextArea, FxComboBox, FxPopupMenu, FxRadioButton, FxRadioGroup, FxDateTimePicker, FxSlider, FxSegmentedButton, FxTabPanel, FxPagePanel, FxCardContainer, FxDisclosureTriangle, FxColorPicker, FxProgressBar, FxProgressWheel, FxSeparator, FxStyledLabel, FxGroupBox, FxFlexLayout, FxGridLayout, FxListBox, FxGrid, FxLookupComboBox, FxLocalizationGallery, FxRibbonToolbar, FxRibbonDesigner, FxRibbonIconView.

## 3. Inputs — full option sets
**Shared decoration:** `label` (floating), `hintText`, `helpText`, `errorText`, `enabled`, `isDense`, **`reserveSupportingTextSpace`** (blank helper line keeps form rows aligned; counter-aware). Precedence: error > helper > reserved blank.
- **FxLabel**: text, enabled (0.38 opacity when off), softWrap, alignment, style.
- **FxButton** (`DesktopButton`): prominence (primary/normal/quiet) × size (compact/regular/large), icon, disabled.
- **FxTextField** (`DesktopTextField`): validation, helper, read-only, **password**, constraints, **character count**, **commit-time masks**, prefix/suffix icons, requiredInput.
- **FxTextArea** (`DesktopTextArea`): minLines/maxLines, validation, counter, predictable scroll.
- **FxPopupMenu** (`DesktopPopupMenu`): fixed choice, `emptyText`, value-in-options guard, ellipsis, isExpanded.
- **FxComboBox** (`DesktopComboBox`): autocomplete `options`, owned/external `controller`, `onChanged`/`onCommit`(blur/submit/pick)/`onOptionSelected`, `maxVisibleOptions`(6).
- **FxCheckBox** (`DesktopCheckBox`): value, tristate (null=indeterminate), enabled.
- **FxRadioButton/Group<T>** (`DesktopRadio*`): generic value; `FxRadioOption<T>{value,label,enabled}`; orientation vertical/horizontal-wrap; spacing.
- **FxSlider** (`DesktopSlider`): value/min/max/divisions, `onChangeStart`/`onChanged`/`onChangeEnd`, valueLabel — **plus `FxSlider.range`** (RangeValues, two thumbs, range callbacks).
- **FxDateTimePicker** (`DesktopDateTimePicker`): mode date/time/dateTime, **nullable** (× clear), firstDate/lastDate/currentDate, injectable `datePicker`/`timePicker` delegates, button-like field, time preserves date part, keyboard-first time entry.
- **FxColorPicker** (`DesktopColorPicker`): compact swatch button → **dialog**: 12-swatch palette + **HSV sliders** (Hue 0–360, Sat/Value 0–1) + **RGB hex** field with validation + preview + **No Color / Cancel / Apply**; `onChanged`/`onCommit`; injectable `picker` delegate. Default palette: black, slate, white, red, orange, amber, green, cyan, blue, violet, pink, purple.

## 4. Feedback / containers / static
- **FxProgressBar**: value/min/max, `normalizedValue`, 14px, radius from theme.
- **FxProgressWheel**: size(24)/strokeWidth(3), indeterminate.
- **FxSeparator**: orientation h/v, thickness, color (defaults gridLine).
- **FxGroupBox**: titled framed container.
- **FxStyledLabel** + **`FxStyledTextSpan`**: mixed styled runs (bold/italic/color/mono).

## 5. Navigation
- **FxTabPanel** (`DesktopTabPanel`): visible tabs + underline; controlled index.
- **FxPagePanel** (`DesktopPagePanel`): headless indexed pages (kept mounted).
- **FxCardContainer**: headless indexed card stack (pair w/ external selector).
- **FxSegmentedButton** (`DesktopSegmentedButton`): single-select connected segments.
- **FxDisclosureTriangle**: collapsible section.

## 6. Layout (`fx_layout.dart`) — richer than a CSS wrapper
Full **serializable layout model** for the generator, plus widgets:
- Enums: `FxXojoTarget`, `FxLayoutKind`, `FxFlexDirection`, `FxFlexWrap`, `FxJustifyContent`, `FxAlignItems`, `FxLayoutOverflow`, `FxTrackSizeType`.
- Specs: `FxTrackSize`, `FxFlexItemSpec`, `FxGridPlacementSpec`, `FxLayoutSpec` (round-trips JSON for codegen), managers `FxFlexLayoutManager`/`FxGridLayoutManager`.
- Widgets: `FxFlexLayout` + `FxFlexItem`; `FxGridLayout` + `FxGridPlacement`/`FxGridArea`.

## 7. Tables (`fx_tables.dart`) — see `fxdesktop-source-analysis.md` §2 for the deep read
Recap of the model surface:
- **`FxColumnWidth`** sealed: fixed / fraction / remaining (JSON).
- **`FxCellType`** sealed: text / boolean / choice(options) / lookup(provider).
- **`FxListBoxColumn`**: id, caption, width, minWidth, alignment, editable, visible, sortable, type, lineWrap, supportStyledText, cellRenderer, hasActionButton/actionIcon/onActionPressed, inputMask.
- **`FxListBoxRow`**: id, cells, enabled, height, rowTag.
- **FxListBox** behaviors: resize + double-tap **auto-fit** (50%-cap→wrap), **auto-wrap dynamic row height**, **crosshair** active-row/col HSL tint, inline edit (text/mask/choice/lookup/boolean), **Tab-to-next-cell**, **Ctrl+C/V TSV** clipboard, **undo/redo**, validationErrors (border+icon+tooltip), cellBackgroundColorBuilder, **percentage bar overlay**, implicit checkbox (`"true"`/`"false"`), smart numeric right-align, row reordering, **table states** (ready/loading/empty/error), sticky header, dual scrollbars, focus ring, a11y semantics.
- **FxGrid**: adds selection modes none/**cell/row/range** (`FxGridCellRange`), `showHeaders`, `cellTags`, registers cell BuildContext for range geometry.
- **FxLookupComboBox**: overlay-hosted multi-column lookup cell editor (initialValue, onCommit, onCancel).
- **`FxMaskTextInputFormatter`**: `#`=digit `A`=letter `*`=any; `unmask`/`applyMask`.

## 8. Lookup providers (`fx_lookup_provider.dart`)
- `FxLookupItem<K>{key, display, extraDetails?}`.
- `FxLookupProvider<K>` abstract: `getDisplayValue(key)`, `getOptions(query)` (async, filterable), `getLookupHeaders()`, `toJson()`.
- Implementations: **`FxMapLookupProvider`** (static map), **`FxEnumLookupProvider<Enum>`** (values + optional labels), **`FxDbLookupProvider`** (headers + recordMap + displayColumnIndex — multi-column DB lookup with any-column search).

## 9. Undo/redo (`fx_undo.dart`) — app-level SEMANTIC undo
- **`FxUndoAction`**{label, apply, revert} + `FxUndoAction.batch` (apply in order, revert reversed).
- **`FxUndoController`** (ChangeNotifier): `commit`, **`commitValue<T>`** (skips if unchanged), **`commitBatch`**, `undo`, `redo`, `clear`; `canUndo/canRedo`, `undoLabel/redoLabel`, `undoDepth/redoDepth`.
- **`FxUndoScope`** (InheritedNotifier): provides controller; `.of` / `.maybeOf`.
- Every table mutation (edit, paste, auto-fit) commits a labeled action — semantic ("Edit Status", "Paste Values", "Auto-fit Customer"), not keystroke-level. **Consumers must wrap the app in an `FxUndoScope` for undo to work.**

## 10. Localization — ARB + PO bridge + QA
- **`FxDesktopLocalizations`** (generated from `l10n/fx_desktop_{en,th,ja,ne}.arb`): all built-in **chrome** strings. `fxDesktopLocalizationsOf(context)` (falls back to EN). Register `FxDesktopLocalizations.delegate` in `MaterialApp`.
- **String domains** in the ARB (context keys): date/time picker hints, popup/lookup empty, color-picker dialog (preview/hue/sat/value/hex/error/no-color/cancel/apply), **table** (no-records, load-error, undo labels edit/paste/auto-fit, moving-row feedback, boolean checked/unchecked, cell semantics, validation suffix), grid context-menu copy, designer commands + inspector fields + item-type names, gallery sections, **ribbon** (toolbar semantics, no-tabs, collapse/expand, open-menu, menu-empty, group semantics), and **12 ribbon item-type display names**.
- **`FxLocalizedText`** (`fx_localized_text.dart`): serializable per-locale **model** text (fallback + values by BCP-47 tag; resolve order exact→lang-script→lang-region→language→fallback). Used for designer/ribbon captions that travel through JSON.
- **Localization QA** (`fx_localizations.dart`): `FxLocalizationKey`(name, PO msgctxt), `FxLocalizationIssueCode` (missingLocale, missingKey, duplicateContext, invalidLocaleTag, **placeholderMismatch**, unknownPoContext, untranslatedEntry), `FxLocalizationIssue`. Implies an **ARB↔PO/POT translator bridge** (ARB is runtime source; PO/POT for translators) with automated checks.
- **FxLocalizationGallery**: one-window proof surface switching all component text across EN/TH/JA/NE, sections: form / choice / navigation / date-time-color / table / states / PO bridge.

## 11. Ribbon — full `.ribbon` model (`fx_ribbon_models.dart`)
- **`FxRibbonItemType`** (12): large, medium, small, dropdown, splitButton, mediumDropdown, mediumSplitButton, **gallery**, **toggle**, **checkBox**, **separator**, **columnBreak**. Each has a `jsonValue`; `parse()` tolerant (incl. legacy `inribbongallery`). Helpers `isSeparator`/`isColumnBreak`; item `hasMenu`/`isToggleLike`.
- **`FxRibbonItem`**: caption, tag (stable command id), itemType, isEnabled, isToggleActive, tooltipText, **iconKey**, **keyTip**, menuItems, selectedMenuItemTag (gallery), semanticLabel, and **localizedCaptions/Tooltips/SemanticLabels** (per-locale maps). Named factories per type; `copyWith`, `toggled()`, `resolveCaption/Tooltip/SemanticLabel(locale)`, full JSON.
- **`FxRibbonMenuItem`** (+ `.separator`): caption, tag, localizedCaptions, semanticLabel(+localized).
- **`FxRibbonGroup`**: id, caption(+localized), items, `findItem(tag)`.
- **`FxRibbonTab`** + **`FxRibbonTab.contextual`**: caption(+localized), groups, keyTip; contextual adds `contextGroup` + `accentColor` (the WPS "Drawing Tools / Text Tools" pattern).
- **`FxRibbonDefinition`** (root, later in file): tabs + application button + embedded icons; `.ribbon` string (JSON) round-trip.
- **`FxRibbonEmbeddedIcon`** (svg/png, base64/data-URL) for self-contained `.ribbon` bundles.
- **Layout engine** (`fx_ribbon_layout.dart`): `FxRibbonLayout` computes `FxRibbonLaidTab/Group/Item` from `FxRibbonLayoutMetrics` (column packing, 3-per-column small stacks, column breaks).
- **Icons** (`fx_ribbon_icons.dart`): `FxRibbonIconKind` (material/svg/png/placeholder), `FxRibbonIconSource`, **`FxRibbonIconRegistry`** (resolve `iconKey`→source), `FxRibbonIconView` widget.
- **Widgets**: `FxRibbonToolbar` (tabs, groups, collapse/expand, contextual tabs, keytips, menus, galleries, a11y), `FxRibbonDesigner` (structure tree + live preview + inspector + JSON; add tab/group/item, delete, export JSON, preview-locale, contextual toggle, keytip, command tag, item-type picker, tooltip, icon key, enabled/checked, per-locale captions).

---

## 12. Consolidated gap list — web DS vs source (the build backlog)
Beyond `fxdesktop-source-analysis.md` §3, this deeper read adds:
- **FxColorPicker**: needs the full **HSV dialog** (palette + hue/sat/value + hex validation + no-color/cancel/apply), not just a palette popover.
- **FxSlider**: add **range** variant + `onChangeStart`.
- **Ribbon**: add the **12 item types** (we have ~5) — esp. gallery, toggle, checkbox, separator, mediumDropdown/mediumSplitButton; **contextual tabs** w/ accent color; **keytips**; **collapse/expand**; per-item **localized captions**; **icon registry** (material/svg/png/placeholder).
- **Ribbon designer**: add/delete nodes, export JSON, preview-locale, contextual + keytip + command-tag + per-locale caption editing.
- **Layout**: expose the serializable spec concepts (`FxLayoutSpec`, track sizes, placement) at least in docs.
- **Framework services**: model **FxUndoScope** (semantic undo) + **localization** (ARB/PO bridge, EN/TH/JA/NE, QA) as first-class DS/skill concepts — even if the web mock stubs them.
- **Lookup**: `FxLookupComboBox` + Map/Enum/**Db multi-column** providers.
- **Everywhere**: preserve `toTemplateMap()`/Xojo class names; `reserveSupportingTextSpace` on all inputs.

## 13. Platform notes (per user)
- **ListBox, Grid, Ribbon = desktop-only.** Never render on mobile. Their cell-render/edit *concepts* may seed a separate mobile design later, never by shrinking these controls.
- **Contextual ribbon / tablet-light ribbon** (HarmonyOS/WPS style) = a future variant to explore, not now.
- Serialization/generator shape and Xojo mapping matter because FxDesktop targets **Flutter (mobile→desktop) → Jaspr → Web**; keep names/JSON stable across platforms.
