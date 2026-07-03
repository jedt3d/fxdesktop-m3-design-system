# Explorer App Shell

A faithful recreation of the FxDesktop **Explorer-style ribbon application** — the flagship desktop surface from the FxDesktop Flutter package.

**Composition**
- `FxRibbonToolbar` — the Explorer ribbon (Home / Share / View, application button "File")
- `FxListBox` — dense orders table with sortable headers and single-row selection
- Inspector panel built from `FxGroupBox`, `FxTextField`, `FxPopupMenu`, `FxDateTimePicker`, `FxCheckBox`, `FxColorPicker`, `FxProgressBar`, `FxButton`
- Window title bar + status bar chrome, with a light/dark toggle

**Interactions** — select a row to load it into the inspector; change status/approval; toggle the whole shell between light and dark themes.

Entry: `index.html`. Marked as a Starting Point ("FxDesktop" section).
