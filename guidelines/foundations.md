**English** · [ภาษาไทย](foundations.th.md)

# Foundations — the specimen cards, explained

The `guidelines/` folder renders visual specimen cards in the Design System tab (Colors,
Type, Spacing, Shape, Brand). This doc is the Thai/English reference to what each card shows,
so the foundations are readable outside the card grid. Values are canonical; see the token
files under `tokens/`.

## Colors
- **Primary — brand blue.** Seed `#2563eb` → `primary`, with `on-primary` (#FFF),
  `primary-container` (#DBEAFE), `on-primary-container` (#0F2D6B).
- **Surfaces — tonal ladder.** Near-neutral tiers: background `#F6F7F9` → container-lowest
  (#FFF) → low → container → high → highest, plus outline-variant `#D1D5DB`.
- **Status & accents.** success `#16A34A`, warning `#B45309`, error `#DC2626`, tertiary
  (teal) `#0F766E`, secondary (slate) `#475569`.
- **Table & grid tokens.** header `#F3F4F6`, alt-row `#F9FAFB`, selection `#DBEAFE`, gridline
  `#D1D5DB`.
- **Tonal palette.** The seed expands to M3 tones 10–95; light roles map to tone-40/90, dark
  flips to 80/30. Re-seed = swap the ramp.

## Type
- **Display & headline** — Noto Sans Thai (headless) for window titles and hero numbers.
- **Title, body & label** — the desktop workhorses, dense 13–14px.
- **Mono — data & code** — Roboto Mono for numeric cells, hex, JSON, shortcuts.
- **Thai — head vs headless** — looped (reading) vs loopless (UI); reading line-height +25%
  so stacked tone marks clear.

## Spacing
- **Spacing scale** — 8dp base with a 4px desktop sub-grid (2/4/6/8/10/12/16/20/24/32).
- **Control density** — `FxControlSize` 28 / 34 / 42px (compact/regular/large); table row 30px.
- **Density modes** — `data-density` compact (28/34/42) vs comfortable (40/48/56) on the
  same tokens.

## Shape
- **Corner radii** — 2px ribbon, 4px controls, 6px menus, 8px cards, 12px large, `full` for
  chips/badges only.
- **Elevation** — tight, low-spread shadows (levels 1–5) for overlays only; depth otherwise
  comes from tonal surface tiers.

## Brand
- **Wordmark** — no logo ships in the source. Set the name in Noto Sans Thai Bold with the
  `Fx` prefix in brand blue. Do not invent a logotype.
