# FxChip

Material 3 chip — assist / filter (selectable) / input (removable). Both platforms; touch-sized in comfortable density.

```jsx
<FxChip kind="filter" label="Open" selected={on} onClick={toggle} />
<FxChip kind="assist" icon="event" label="Today" onClick={fn} />
<FxChip kind="input" label="Bangkok" onRemove={fn} />
```

Filter chips show a leading check when selected; input chips show a trailing ×.
