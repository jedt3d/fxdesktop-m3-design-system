/* FxDesktop Component Harness — React web recreation of fx-desktop-example.
   One component family per row with state variants, per the example harness rules. */
const {
  FxRibbonToolbar, FxButton, FxTextField, FxTextArea, FxLabel, FxStyledLabel,
  FxPopupMenu, FxComboBox, FxLookupComboBox, FxCheckBox, FxRadioGroup, FxSlider,
  FxColorPicker, FxDateTimePicker, FxSegmentedButton, FxTabPanel, FxPagePanel,
  FxCardContainer, FxDisclosureTriangle, FxGroupBox, FxSeparator, FxProgressBar,
  FxProgressWheel, FxListBox, FxGrid, FxFlexLayout, FxFlexItem, FxGridLayout,
  FxGridItem, FxIcon, FxLocalizationGallery,
} = window.FxDesktopDS_cede2f;

function Row({ name, note, children }) {
  return (
    <div style={{ display: 'flex', gap: 20, padding: '18px 0', borderBottom: '1px solid var(--md-sys-color-outline-variant)' }}>
      <div style={{ width: 190, flex: 'none' }}>
        <div style={{ fontSize: 13, fontWeight: 600, fontFamily: 'var(--fx-font-mono)', color: 'var(--md-sys-color-on-surface)' }}>{name}</div>
        {note && <div style={{ fontSize: 11.5, color: 'var(--md-sys-color-on-surface-variant)', marginTop: 3 }}>{note}</div>}
      </div>
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'flex-start' }}>{children}</div>
    </div>
  );
}
function Sample({ label, w, children }) {
  return (
    <div style={{ width: w, display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '.4px', color: 'var(--md-sys-color-on-surface-variant)' }}>{label}</div>
      {children}
    </div>
  );
}
const Panel = ({ title, body, c }) => (
  <div style={{ padding: 12, border: '1px solid var(--md-sys-color-outline-variant)', borderRadius: 'var(--fx-radius-card)', borderLeft: '3px solid ' + c, minWidth: 200 }}>
    <div style={{ fontWeight: 600, marginBottom: 3 }}>{title}</div>
    <div style={{ fontSize: 12.5, color: 'var(--md-sys-color-on-surface-variant)' }}>{body}</div>
  </div>
);

const listCols = [
  { id: 'number', caption: 'Order', width: 80, mono: true },
  { id: 'customer', caption: 'Customer' },
  { id: 'status', caption: 'Status', width: 110 },
  { id: 'approved', caption: '✓', width: 46 },
];
const listRows = [
  { id: 'o1', cells: { number: '1001', customer: 'Omega SA', status: 'Open', approved: true } },
  { id: 'o2', cells: { number: '1002', customer: 'Gepard', status: 'Confirmed', approved: false } },
  { id: 'o3', cells: { number: '1003', customer: 'Cindy Crawford', status: 'Draft', approved: false }, enabled: false },
];
const gridCols = [
  { id: 'field', caption: 'Field', width: 110 },
  { id: 'value', caption: 'Value', editable: true },
  { id: 'qty', caption: 'Qty', type: 'number', width: 70, align: 'right', editable: true },
  { id: 'on', caption: 'On', type: 'boolean', width: 54, editable: true },
];
const gridRows = [
  { id: 'g1', cells: { field: 'Layout', value: 'FlexLayout', qty: 3, on: true } },
  { id: 'g2', cells: { field: 'Table', value: 'ListBox', qty: 12, on: false } },
];
const lookupCols = [
  { id: 'code', caption: 'Code', width: 84, mono: true },
  { id: 'name', caption: 'Customer' },
  { id: 'city', caption: 'City', width: 90 },
];
const lookupRows = [
  { id: '1', cells: { code: 'C-1001', name: 'Omega SA', city: 'Bangkok' } },
  { id: '2', cells: { code: 'C-1002', name: 'Gepard GmbH', city: 'Berlin' } },
  { id: '3', cells: { code: 'C-1003', name: 'Initech', city: 'Boston' } },
];

function Harness() {
  const [dark, setDark] = React.useState(false);
  const [chk, setChk] = React.useState(true);
  const [tri, setTri] = React.useState(null);
  const [radio, setRadio] = React.useState('standard');
  const [popup, setPopup] = React.useState('Open');
  const [combo, setCombo] = React.useState('Bangkok');
  const [look, setLook] = React.useState('Omega SA');
  const [slider, setSlider] = React.useState(40);
  const [color, setColor] = React.useState('#2563eb');
  const [due, setDue] = React.useState(new Date(2026, 5, 4));
  const [seg, setSeg] = React.useState('list');
  const [tab, setTab] = React.useState(0);
  const [page, setPage] = React.useState(0);
  const [card, setCard] = React.useState(0);
  const [disc, setDisc] = React.useState(true);
  const [locale, setLocale] = React.useState('th');
  React.useEffect(() => { document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light'); }, [dark]);

  return (
    <div style={{ maxWidth: 1080, margin: '0 auto', padding: '22px 24px 60px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 20, marginBottom: 8 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 22, fontWeight: 700 }}>FxDesktop Component Harness</div>
          <div style={{ fontSize: 13, color: 'var(--md-sys-color-on-surface-variant)', marginTop: 4 }}>One component family per row, optimized for desktop visual checks.</div>
        </div>
        <FxButton label={dark ? 'Light' : 'Dark'} icon={dark ? 'light_mode' : 'dark_mode'} prominence="quiet" size="compact" onClick={() => setDark((d) => !d)} />
      </div>

      <Row name="FxRibbonToolbar" note="Explorer sample">
        <div style={{ width: '100%', overflowX: 'auto' }}><FxRibbonToolbar style={{ width: 'max-content' }} /></div>
      </Row>

      <Row name="FxButton" note="prominence · size">
        <Sample label="Primary"><FxButton label="Save order" icon="save" prominence="primary" onClick={() => {}} /></Sample>
        <Sample label="Normal"><FxButton label="Cancel" onClick={() => {}} /></Sample>
        <Sample label="Quiet"><FxButton label="Reset" prominence="quiet" onClick={() => {}} /></Sample>
        <Sample label="Disabled"><FxButton label="Save" prominence="primary" disabled /></Sample>
        <Sample label="Compact"><FxButton label="Add" icon="add" size="compact" onClick={() => {}} /></Sample>
        <Sample label="Large"><FxButton label="Run" icon="play_arrow" size="large" prominence="primary" onClick={() => {}} /></Sample>
      </Row>

      <Row name="FxTextField" note="single-line input">
        <Sample label="Required + counter" w={220}><FxTextField label="Customer" value="Omega SA" requiredInput maxLength={24} showCharacterCount /></Sample>
        <Sample label="Error" w={220}><FxTextField label="Order No" errorText="Order number is required." reserveSupportingTextSpace /></Sample>
        <Sample label="Password + icons" w={210}><FxTextField label="Password" value="temporary" obscureText prefixIcon="lock" suffixIcon="visibility" reserveSupportingTextSpace /></Sample>
        <Sample label="Read only" w={200}><FxTextField label="Contract" value="A 589434" readOnly reserveSupportingTextSpace /></Sample>
        <Sample label="Disabled" w={200}><FxTextField label="Customer" hintText="Disabled" enabled={false} reserveSupportingTextSpace /></Sample>
      </Row>

      <Row name="FxTextArea" note="multiline input">
        <Sample label="Helper" w={280}><FxTextArea label="Notes" helpText="Visible to operations." minLines={3} maxLines={4} /></Sample>
        <Sample label="Error" w={280}><FxTextArea label="Notes" errorText="Notes are required." minLines={3} maxLines={4} /></Sample>
      </Row>

      <Row name="FxLabel · FxStyledLabel" note="static text">
        <Sample label="Label" w={220}><FxLabel text="Order summary label with wrapping enabled." /></Sample>
        <Sample label="Styled spans" w={260}><FxStyledLabel spans={[{ text: 'Total ' }, { text: '฿1,234.50', bold: true, mono: true, color: 'var(--md-sys-color-primary)' }, { text: ' incl. VAT' }]} /></Sample>
        <Sample label="Disabled" w={160}><FxLabel text="Disabled label" enabled={false} /></Sample>
      </Row>

      <Row name="FxPopupMenu · FxComboBox" note="fixed choice / editable">
        <Sample label="Popup (fixed)" w={220}><FxPopupMenu label="Status" options={['Open', 'Pending', 'Closed']} selectedValue={popup} onChange={setPopup} /></Sample>
        <Sample label="Combo (editable)" w={220}><FxComboBox label="City" value={combo} options={['Bangkok', 'Boston', 'Berlin', 'Zurich']} onChange={setCombo} onOptionSelected={setCombo} /></Sample>
        <Sample label="Disabled" w={200}><FxPopupMenu label="Status" options={['Open']} selectedValue="Open" enabled={false} /></Sample>
      </Row>

      <Row name="FxLookupComboBox" note="multi-column DB lookup">
        <Sample label="Searchable" w={300}><FxLookupComboBox label="Customer" value={look} columns={lookupCols} rows={lookupRows} displayColumn="name" onSelect={(r) => setLook(r.cells.name)} /></Sample>
      </Row>

      <Row name="FxCheckBox · FxRadioGroup" note="selection">
        <Sample label="Checkbox" w={180}>
          <FxCheckBox label="Approved" value={chk} onChange={setChk} />
          <FxCheckBox label="Mixed" value={tri} tristate onChange={setTri} />
          <FxCheckBox label="Disabled" value={true} enabled={false} />
        </Sample>
        <Sample label="Radio group" w={180}>
          <FxRadioGroup value={radio} onChange={setRadio} options={[{ value: 'standard', label: 'Standard' }, { value: 'express', label: 'Express' }, { value: 'pickup', label: 'Pickup', enabled: false }]} />
        </Sample>
      </Row>

      <Row name="FxSlider · FxColorPicker" note="value input">
        <Sample label="Discrete slider" w={260}><FxSlider value={slider} min={0} max={100} divisions={10} valueLabel={slider + '%'} onChange={setSlider} /></Sample>
        <Sample label="Color (nullable)" w={200}>
          <FxColorPicker label="Accent" value={color} onChange={setColor} />
          <FxColorPicker label="Optional" value={null} onChange={() => {}} />
        </Sample>
      </Row>

      <Row name="FxDateTimePicker" note="date / time / datetime">
        <Sample label="Date" w={190}><FxDateTimePicker label="Due date" mode="date" value={due} onChange={setDue} /></Sample>
        <Sample label="Time" w={190}><FxDateTimePicker label="Reminder" mode="time" value={new Date(2026, 5, 4, 9, 30)} /></Sample>
        <Sample label="Date-time" w={220}><FxDateTimePicker label="Appointment" mode="datetime" value={new Date(2026, 5, 4, 14, 15)} /></Sample>
      </Row>

      <Row name="FxSegmentedButton" note="mode selector">
        <FxSegmentedButton value={seg} onChange={setSeg} options={[{ value: 'list', label: 'List', icon: 'view_list' }, { value: 'grid', label: 'Grid', icon: 'grid_view' }, { value: 'cols', label: 'Columns', icon: 'view_column' }]} />
      </Row>

      <Row name="FxTabPanel" note="visible tabs">
        <div style={{ width: '100%', maxWidth: 620 }}>
          <FxTabPanel tabs={['Summary', 'Pricing', 'Audit']} selectedIndex={tab} onChange={setTab}>
            <Panel title="Summary" body="Order overview and customer." c="#2563eb" />
            <Panel title="Pricing" body="Line items and totals." c="#16a34a" />
            <Panel title="Audit" body="Change history log." c="#b45309" />
          </FxTabPanel>
        </div>
      </Row>

      <Row name="FxPagePanel · FxCardContainer" note="headless indexed containers">
        <Sample label="Page panel" w={280}>
          <FxSegmentedButton value={String(page)} onChange={(v) => setPage(Number(v))} options={[{ value: '0', label: 'Page 1' }, { value: '1', label: 'Page 2' }]} />
          <FxPagePanel selectedIndex={page}><Panel title="Page 1" body="First page content." c="#2563eb" /><Panel title="Page 2" body="Second page content." c="#0f766e" /></FxPagePanel>
        </Sample>
        <Sample label="Card container" w={280}>
          <FxSegmentedButton value={String(card)} onChange={(v) => setCard(Number(v))} options={[{ value: '0', label: 'Card A' }, { value: '1', label: 'Card B' }]} />
          <FxCardContainer selectedIndex={card}><Panel title="Card A" body="Card A content." c="#b45309" /><Panel title="Card B" body="Card B content." c="#7c3aed" /></FxCardContainer>
        </Sample>
      </Row>

      <Row name="FxDisclosureTriangle · FxGroupBox" note="containers">
        <Sample label="Disclosure" w={240}>
          <FxDisclosureTriangle title="Advanced options" expanded={disc} onChange={setDisc}>
            <div style={{ fontSize: 13, color: 'var(--md-sys-color-on-surface-variant)' }}>Hidden settings revealed on expand.</div>
          </FxDisclosureTriangle>
        </Sample>
        <Sample label="Group box" w={260}>
          <FxGroupBox title="Customer"><div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13 }}><div>Omega SA</div><FxSeparator /><div style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>Order #1001 · Open</div></div></FxGroupBox>
        </Sample>
      </Row>

      <Row name="FxProgressBar · FxProgressWheel" note="feedback">
        <Sample label="Progress 62%" w={240}><FxProgressBar value={62} /></Sample>
        <Sample label="Complete" w={240}><FxProgressBar value={100} /></Sample>
        <Sample label="Wheel"><FxProgressWheel /></Sample>
      </Row>

      <Row name="FxListBox" note="record table · sort · select">
        <div style={{ width: '100%', maxWidth: 560 }}><FxListBox columns={listCols} rows={listRows} selectedIds={['o1']} height={140} /></div>
      </Row>

      <Row name="FxGrid" note="cell edit · double-click">
        <div style={{ width: '100%', maxWidth: 480 }}><FxGrid columns={gridCols} rows={gridRows} height={110} /></div>
      </Row>

      <Row name="FxFlexLayout · FxGridLayout" note="layout managers">
        <Sample label="Flex row" w={320}>
          <FxFlexLayout direction="row" gap={8}>
            <FxFlexItem basis={90}><div style={{ padding: '8px 10px', background: 'var(--md-sys-color-primary-container)', color: 'var(--md-sys-color-on-primary-container)', borderRadius: 6, fontSize: 12, textAlign: 'center' }}>sidebar</div></FxFlexItem>
            <FxFlexItem grow={1}><div style={{ padding: '8px 10px', background: 'var(--md-sys-color-secondary-container)', color: 'var(--md-sys-color-on-secondary-container)', borderRadius: 6, fontSize: 12, textAlign: 'center' }}>grow: 1</div></FxFlexItem>
          </FxFlexLayout>
        </Sample>
        <Sample label="Grid 3-col" w={260}>
          <FxGridLayout columns={3} gap={8}>
            {['A', 'B', 'C'].map((x) => <div key={x} style={{ padding: '8px', background: 'var(--md-sys-color-tertiary-container)', color: 'var(--md-sys-color-on-tertiary-container)', borderRadius: 6, fontSize: 12, textAlign: 'center' }}>{x}</div>)}
          </FxGridLayout>
        </Sample>
      </Row>

      <Row name="FxIcon" note="Material Symbols">
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          {['content_copy', 'content_paste', 'delete', 'create_new_folder', 'share', 'print', 'settings', 'search'].map((n) => <FxIcon key={n} name={n} size={22} color="var(--md-sys-color-on-surface-variant)" />)}
          <FxIcon name="check_circle" size={22} filled color="var(--md-sys-color-success)" />
          <FxIcon name="warning" size={22} filled color="var(--md-sys-color-warning)" />
        </div>
      </Row>

      <Row name="FxLocalizationGallery" note="EN / TH / JA / NE">
        <div style={{ width: '100%', maxWidth: 700 }}><FxLocalizationGallery locale={locale} onLocaleChange={setLocale} /></div>
      </Row>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Harness />);
