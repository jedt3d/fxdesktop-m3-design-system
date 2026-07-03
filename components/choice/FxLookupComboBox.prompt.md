# FxLookupComboBox

Hosted multi-column database lookup (Xojo DesktopComboBox lookup cell editor). Searchable dropdown that shows a mini record table; picking a row fills the field.

```jsx
<FxLookupComboBox label="Customer" value={name}
  columns={[{id:'code',caption:'Code',width:80,mono:true},{id:'name',caption:'Name'},{id:'city',caption:'City',width:90}]}
  rows={customers} displayColumn="name" onSelect={r => setName(r.cells.name)} />
```

**Variants / props:** searchable · multi-column · displayColumn · onSelect(row)
