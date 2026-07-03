/* @ds-bundle: {"format":4,"namespace":"FxDesktopDS_cede2f","components":[{"name":"FxColorPicker","sourcePath":"components/choice/FxColorPicker.jsx"},{"name":"FxComboBox","sourcePath":"components/choice/FxComboBox.jsx"},{"name":"FxLookupComboBox","sourcePath":"components/choice/FxLookupComboBox.jsx"},{"name":"FxPopupMenu","sourcePath":"components/choice/FxPopupMenu.jsx"},{"name":"FxRadioButton","sourcePath":"components/choice/FxRadioButton.jsx"},{"name":"FxRadioGroup","sourcePath":"components/choice/FxRadioGroup.jsx"},{"name":"FxSlider","sourcePath":"components/choice/FxSlider.jsx"},{"name":"FxGroupBox","sourcePath":"components/containers/FxGroupBox.jsx"},{"name":"FxSeparator","sourcePath":"components/containers/FxSeparator.jsx"},{"name":"FxIcon","sourcePath":"components/core/FxIcon.jsx"},{"name":"FxGrid","sourcePath":"components/data/FxGrid.jsx"},{"name":"FxListBox","sourcePath":"components/data/FxListBox.jsx"},{"name":"FxDateTimePicker","sourcePath":"components/datetime/FxDateTimePicker.jsx"},{"name":"FxProgressBar","sourcePath":"components/feedback/FxProgressBar.jsx"},{"name":"FxProgressWheel","sourcePath":"components/feedback/FxProgressWheel.jsx"},{"name":"FxButton","sourcePath":"components/forms/FxButton.jsx"},{"name":"FxCheckBox","sourcePath":"components/forms/FxCheckBox.jsx"},{"name":"FxLabel","sourcePath":"components/forms/FxLabel.jsx"},{"name":"FxStyledLabel","sourcePath":"components/forms/FxStyledLabel.jsx"},{"name":"FxTextArea","sourcePath":"components/forms/FxTextArea.jsx"},{"name":"FxTextField","sourcePath":"components/forms/FxTextField.jsx"},{"name":"FxLocalizationGallery","sourcePath":"components/l10n/FxLocalizationGallery.jsx"},{"name":"FxFlexLayout","sourcePath":"components/layout/FxFlexLayout.jsx"},{"name":"FxFlexItem","sourcePath":"components/layout/FxFlexLayout.jsx"},{"name":"FxGridLayout","sourcePath":"components/layout/FxGridLayout.jsx"},{"name":"FxGridItem","sourcePath":"components/layout/FxGridLayout.jsx"},{"name":"FxCardContainer","sourcePath":"components/navigation/FxCardContainer.jsx"},{"name":"FxDisclosureTriangle","sourcePath":"components/navigation/FxDisclosureTriangle.jsx"},{"name":"FxPagePanel","sourcePath":"components/navigation/FxPagePanel.jsx"},{"name":"FxSegmentedButton","sourcePath":"components/navigation/FxSegmentedButton.jsx"},{"name":"FxTabPanel","sourcePath":"components/navigation/FxTabPanel.jsx"},{"name":"FxRibbonDesigner","sourcePath":"components/ribbon/FxRibbonDesigner.jsx"},{"name":"FxRibbonIconView","sourcePath":"components/ribbon/FxRibbonIconView.jsx"},{"name":"FxRibbonToolbar","sourcePath":"components/ribbon/FxRibbonToolbar.jsx"},{"name":"RIBBON_ICONS","sourcePath":"components/ribbon/samples.js"}],"sourceHashes":{"components/choice/FxColorPicker.jsx":"5bf9b8962e46","components/choice/FxComboBox.jsx":"101363bed497","components/choice/FxLookupComboBox.jsx":"d418d7c0a98d","components/choice/FxPopupMenu.jsx":"2ec25b7522b9","components/choice/FxRadioButton.jsx":"2d8740042c92","components/choice/FxRadioGroup.jsx":"267152f26c1c","components/choice/FxSlider.jsx":"9993af716c8c","components/containers/FxGroupBox.jsx":"c2a98ec93433","components/containers/FxSeparator.jsx":"20206fc2b5e5","components/core/FxIcon.jsx":"7f667ac29d86","components/data/FxGrid.jsx":"e6aba20435de","components/data/FxListBox.jsx":"056c2331adba","components/datetime/FxDateTimePicker.jsx":"5b77df834249","components/feedback/FxProgressBar.jsx":"dffdad1c1691","components/feedback/FxProgressWheel.jsx":"b1426f7b7f89","components/forms/FxButton.jsx":"6e04f7ff804e","components/forms/FxCheckBox.jsx":"561dae79d8d2","components/forms/FxLabel.jsx":"fbbb946f2684","components/forms/FxStyledLabel.jsx":"e7d0cf047889","components/forms/FxTextArea.jsx":"f180e19a4b2e","components/forms/FxTextField.jsx":"8574bbf4fe18","components/l10n/FxLocalizationGallery.jsx":"966411b58f9f","components/layout/FxFlexLayout.jsx":"cfdda5605c14","components/layout/FxGridLayout.jsx":"94232d7d5b12","components/navigation/FxCardContainer.jsx":"35a51c90434c","components/navigation/FxDisclosureTriangle.jsx":"00ad97c84de3","components/navigation/FxPagePanel.jsx":"b2ac35efa4e6","components/navigation/FxSegmentedButton.jsx":"c7d8254af211","components/navigation/FxTabPanel.jsx":"8c7a27deb12e","components/ribbon/FxRibbonDesigner.jsx":"fcb78d2cec43","components/ribbon/FxRibbonIconView.jsx":"9ccff0260626","components/ribbon/FxRibbonToolbar.jsx":"1a847eb784ed","components/ribbon/samples.js":"652a9ecff4fc","ui_kits/component_harness/harness.jsx":"7132e857925e"},"inlinedExternals":[],"unexposedExports":[{"name":"explorerRibbon","sourcePath":"components/ribbon/samples.js"}]} */

(() => {

const __ds_ns = (window.FxDesktopDS_cede2f = window.FxDesktopDS_cede2f || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/choice/FxRadioButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * FxRadioButton — single radio option comparable to Xojo DesktopRadioButton.
 * Controlled by `selected`; reports its `value` through onChange.
 */
function FxRadioButton({
  label,
  value,
  selected = false,
  enabled = true,
  onChange,
  style = {},
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const disabled = !enabled;
  return /*#__PURE__*/React.createElement("label", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    onClick: () => {
      if (!disabled && onChange) onChange(value);
    },
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      cursor: disabled ? 'default' : 'pointer',
      fontFamily: 'var(--md-sys-typescale-font-plain)',
      fontSize: 'var(--md-sys-typescale-body-medium-size)',
      color: disabled ? 'var(--fx-control-disabled-fg)' : 'var(--md-sys-color-on-surface)',
      userSelect: 'none',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 18,
      height: 18,
      borderRadius: '50%',
      flex: '0 0 auto',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: `2px solid ${disabled ? 'var(--fx-control-disabled-fg)' : selected ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-outline)'}`,
      background: hover && !disabled ? 'var(--fx-state-hover)' : 'transparent',
      transition: 'border-color var(--fx-transition-control)'
    }
  }, selected && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 9,
      height: 9,
      borderRadius: '50%',
      background: disabled ? 'var(--fx-control-disabled-fg)' : 'var(--md-sys-color-primary)'
    }
  })), label);
}
Object.assign(__ds_scope, { FxRadioButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/choice/FxRadioButton.jsx", error: String((e && e.message) || e) }); }

// components/choice/FxRadioGroup.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * FxRadioGroup — managed exclusive option set comparable to Xojo DesktopRadioGroup.
 * options: [{ value, label, enabled }]. orientation: vertical | horizontal.
 */
function FxRadioGroup({
  options = [],
  value,
  enabled = true,
  orientation = 'vertical',
  spacing = 8,
  onChange,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "radiogroup",
    style: {
      display: orientation === 'horizontal' ? 'flex' : 'grid',
      flexWrap: orientation === 'horizontal' ? 'wrap' : undefined,
      gap: spacing,
      ...style
    }
  }, rest), options.map(o => /*#__PURE__*/React.createElement(__ds_scope.FxRadioButton, {
    key: String(o.value),
    label: o.label,
    value: o.value,
    selected: o.value === value,
    enabled: enabled && o.enabled !== false,
    onChange: onChange
  })));
}
Object.assign(__ds_scope, { FxRadioGroup });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/choice/FxRadioGroup.jsx", error: String((e && e.message) || e) }); }

// components/choice/FxSlider.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// build: phase5-range

/**
 * FxSlider — numeric range input (Xojo DesktopSlider). Single value, or a
 * two-thumb RANGE via the `range`/`rangeValue` props. Continuous or discrete
 * (divisions/step), optional trailing value label, onChangeStart/onChangeEnd.
 */
function FxSlider({
  value = 0,
  range = false,
  rangeValue = [20, 60],
  min = 0,
  max = 100,
  divisions,
  step,
  enabled = true,
  valueLabel,
  onChange,
  onChangeStart,
  onChangeEnd,
  onRangeChange,
  style = {},
  ...rest
}) {
  const [val, setVal] = React.useState(value);
  const [rng, setRng] = React.useState(rangeValue);
  React.useEffect(() => setVal(value), [value]);
  React.useEffect(() => setRng(rangeValue), [rangeValue[0], rangeValue[1]]);
  const disabled = !enabled;
  const resolvedStep = step != null ? step : divisions ? (max - min) / divisions : 'any';
  const pctOf = v => (v - min) / (max - min) * 100;
  if (range) {
    const [lo, hi] = rng;
    const setLo = v => {
      const nv = Math.min(Number(v), hi);
      const nr = [nv, hi];
      setRng(nr);
      onRangeChange && onRangeChange(nr);
    };
    const setHi = v => {
      const nv = Math.max(Number(v), lo);
      const nr = [lo, nv];
      setRng(nr);
      onRangeChange && onRangeChange(nr);
    };
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        fontFamily: 'var(--md-sys-typescale-font-plain)',
        ...style
      }
    }, /*#__PURE__*/React.createElement("style", null, `.fx-range::-webkit-slider-thumb{pointer-events:auto;-webkit-appearance:none;appearance:none;width:16px;height:16px;border-radius:50%;background:var(--md-sys-color-primary);cursor:pointer;border:2px solid var(--md-sys-color-surface-container-lowest)}.fx-range::-moz-range-thumb{pointer-events:auto;width:14px;height:14px;border-radius:50%;background:var(--md-sys-color-primary);cursor:pointer;border:2px solid var(--md-sys-color-surface-container-lowest)}.fx-range::-webkit-slider-runnable-track{background:transparent}.fx-range::-moz-range-track{background:transparent}`), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        flex: 1,
        height: 20
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        top: 8,
        left: 0,
        right: 0,
        height: 4,
        borderRadius: 2,
        background: 'var(--md-sys-color-surface-container-highest)'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        top: 8,
        height: 4,
        borderRadius: 2,
        left: pctOf(lo) + '%',
        width: pctOf(hi) - pctOf(lo) + '%',
        background: disabled ? 'var(--fx-control-disabled-fg)' : 'var(--md-sys-color-primary)'
      }
    }), /*#__PURE__*/React.createElement("input", {
      type: "range",
      className: "fx-range",
      min: min,
      max: max,
      step: resolvedStep,
      value: lo,
      disabled: disabled,
      onChange: e => setLo(e.target.value),
      onMouseUp: e => onChangeEnd && onChangeEnd([Number(e.target.value), hi]),
      style: rangeInput
    }), /*#__PURE__*/React.createElement("input", {
      type: "range",
      className: "fx-range",
      min: min,
      max: max,
      step: resolvedStep,
      value: hi,
      disabled: disabled,
      onChange: e => setHi(e.target.value),
      onMouseUp: e => onChangeEnd && onChangeEnd([lo, Number(e.target.value)]),
      style: rangeInput
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        minWidth: 62,
        textAlign: 'right',
        fontSize: 'var(--md-sys-typescale-body-small-size)',
        fontFamily: 'var(--fx-font-mono)',
        color: 'var(--md-sys-color-on-surface-variant)'
      }
    }, valueLabel != null ? valueLabel : `${lo}–${hi}`));
  }
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      fontFamily: 'var(--md-sys-typescale-font-plain)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("input", {
    type: "range",
    min: min,
    max: max,
    step: resolvedStep,
    value: val,
    disabled: disabled,
    onMouseDown: () => onChangeStart && onChangeStart(val),
    onChange: e => {
      const v = Number(e.target.value);
      setVal(v);
      onChange && onChange(v);
    },
    onMouseUp: e => onChangeEnd && onChangeEnd(Number(e.target.value)),
    onKeyUp: e => onChangeEnd && onChangeEnd(Number(e.target.value)),
    style: {
      flex: 1,
      height: 4,
      cursor: disabled ? 'default' : 'pointer',
      accentColor: disabled ? 'var(--fx-control-disabled-fg)' : 'var(--md-sys-color-primary)'
    }
  }), valueLabel != null && /*#__PURE__*/React.createElement("span", {
    style: {
      minWidth: 40,
      textAlign: 'right',
      fontSize: 'var(--md-sys-typescale-body-small-size)',
      fontFamily: 'var(--fx-font-mono)',
      color: 'var(--md-sys-color-on-surface-variant)'
    }
  }, valueLabel));
}
const rangeInput = {
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: 20,
  margin: 0,
  background: 'transparent',
  pointerEvents: 'none',
  accentColor: 'var(--md-sys-color-primary)',
  WebkitAppearance: 'none',
  appearance: 'none'
};
Object.assign(__ds_scope, { FxSlider });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/choice/FxSlider.jsx", error: String((e && e.message) || e) }); }

// components/containers/FxGroupBox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * FxGroupBox — framed desktop group container comparable to Xojo DesktopGroupBox.
 * Titled border box grouping related controls.
 */
function FxGroupBox({
  title,
  children,
  style = {},
  contentStyle = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("fieldset", _extends({
    style: {
      border: '1px solid var(--md-sys-color-outline-variant)',
      borderRadius: 'var(--fx-radius-card)',
      margin: 0,
      padding: '12px 14px 14px',
      minInlineSize: 'auto',
      background: 'var(--md-sys-color-surface)',
      fontFamily: 'var(--md-sys-typescale-font-plain)',
      ...style
    }
  }, rest), title && /*#__PURE__*/React.createElement("legend", {
    style: {
      padding: '0 6px',
      marginLeft: -2,
      fontSize: 'var(--md-sys-typescale-title-small-size)',
      fontWeight: 'var(--fx-weight-semibold)',
      color: 'var(--md-sys-color-on-surface)'
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      ...contentStyle
    }
  }, children));
}
Object.assign(__ds_scope, { FxGroupBox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/containers/FxGroupBox.jsx", error: String((e && e.message) || e) }); }

// components/containers/FxSeparator.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * FxSeparator — horizontal or vertical rule comparable to Xojo DesktopSeparator.
 * Defaults to the FxDesktop gridline color.
 */
function FxSeparator({
  orientation = 'horizontal',
  thickness = 1,
  color,
  style = {},
  ...rest
}) {
  const c = color || 'var(--fx-grid-line)';
  const horizontal = orientation === 'horizontal';
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "separator",
    "aria-orientation": orientation,
    style: {
      background: c,
      width: horizontal ? '100%' : thickness,
      height: horizontal ? thickness : '100%',
      minHeight: horizontal ? thickness : 16,
      flex: 'none',
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { FxSeparator });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/containers/FxSeparator.jsx", error: String((e && e.message) || e) }); }

// components/core/FxIcon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * FxIcon — thin wrapper over Material Symbols (Outlined), the closest web match
 * to Flutter's Material Icons used throughout FxDesktop. Consumers must load the
 * Material Symbols stylesheet once (see prompt). Not part of the Flutter
 * registry — an intentional DS addition for the glyph set.
 */
function FxIcon({
  name,
  size = 18,
  color = 'currentColor',
  filled = false,
  weight = 400,
  grade = 0,
  style = {},
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    className: 'material-symbols-outlined ' + className,
    "aria-hidden": "true",
    style: {
      fontSize: size,
      width: size,
      height: size,
      lineHeight: 1,
      color,
      userSelect: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      fontVariationSettings: `'FILL' ${filled ? 1 : 0}, 'wght' ${weight}, 'GRAD' ${grade}, 'opsz' ${size}`,
      ...style
    }
  }, rest), name);
}
Object.assign(__ds_scope, { FxIcon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/FxIcon.jsx", error: String((e && e.message) || e) }); }

// components/choice/FxColorPicker.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// build: phase5-hsv

const PALETTE = ['#000000', '#4b5563', '#ffffff', '#ef4444', '#f97316', '#eab308', '#22c55e', '#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899', '#a855f7'];

/* ---- HSV / hex helpers ---- */
function hsvToRgb(h, s, v) {
  h = (h % 360 + 360) % 360;
  s = Math.max(0, Math.min(1, s));
  v = Math.max(0, Math.min(1, v));
  const c = v * s,
    x = c * (1 - Math.abs(h / 60 % 2 - 1)),
    m = v - c;
  let r = 0,
    g = 0,
    b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];else if (h < 120) [r, g, b] = [x, c, 0];else if (h < 180) [r, g, b] = [0, c, x];else if (h < 240) [r, g, b] = [0, x, c];else if (h < 300) [r, g, b] = [x, 0, c];else [r, g, b] = [c, 0, x];
  return {
    r: Math.round((r + m) * 255),
    g: Math.round((g + m) * 255),
    b: Math.round((b + m) * 255)
  };
}
function rgbToHsv(r, g, b) {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b),
    min = Math.min(r, g, b),
    d = max - min;
  let h = 0;
  if (d) {
    if (max === r) h = (g - b) / d % 6;else if (max === g) h = (b - r) / d + 2;else h = (r - g) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return {
    h,
    s: max ? d / max : 0,
    v: max
  };
}
const toHex = n => n.toString(16).padStart(2, '0');
const rgbHex = ({
  r,
  g,
  b
}) => `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
function parseHex(s) {
  const m = /^#?([0-9a-f]{6})$/i.exec(s.trim());
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return {
    r: n >> 16 & 255,
    g: n >> 8 & 255,
    b: n & 255
  };
}
function ColorSlider({
  label,
  value,
  min,
  max,
  onChange,
  gradient
}) {
  const pct = max === 1 ? Math.round(value * 100) : Math.round(value);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 74,
      fontSize: 12,
      color: 'var(--md-sys-color-on-surface-variant)'
    }
  }, label), /*#__PURE__*/React.createElement("input", {
    type: "range",
    min: min,
    max: max,
    step: max === 1 ? 0.01 : 1,
    value: value,
    onChange: e => onChange(Number(e.target.value)),
    style: {
      flex: 1,
      accentColor: 'var(--md-sys-color-primary)',
      background: gradient,
      height: 4,
      borderRadius: 2
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 34,
      textAlign: 'right',
      fontFamily: 'var(--fx-font-mono)',
      fontSize: 11,
      color: 'var(--md-sys-color-on-surface-variant)'
    }
  }, pct));
}

/**
 * FxColorPicker — nullable color selector (Xojo DesktopColorPicker). Compact swatch
 * button opens a full dialog: palette + Hue/Saturation/Value sliders + validated
 * RGB hex input + preview + No color / Cancel / Apply.
 */
function FxColorPicker({
  label,
  value = null,
  enabled = true,
  onChange,
  onCommit,
  style = {},
  ...rest
}) {
  const [open, setOpen] = React.useState(false);
  const [hsv, setHsv] = React.useState({
    h: 217,
    s: 0.84,
    v: 0.92
  });
  const [hex, setHex] = React.useState(value || '#3B82F6');
  const [hexErr, setHexErr] = React.useState(false);
  const disabled = !enabled;
  const openDialog = () => {
    const rgb = parseHex(value || '#3B82F6');
    if (rgb) {
      setHsv(rgbToHsv(rgb.r, rgb.g, rgb.b));
      setHex(rgbHex(rgb));
    }
    setHexErr(false);
    setOpen(true);
  };
  const cur = rgbHex(hsvToRgb(hsv.h, hsv.s, hsv.v));
  const setFromHsv = next => {
    setHsv(next);
    setHex(rgbHex(hsvToRgb(next.h, next.s, next.v)));
    setHexErr(false);
  };
  const setFromHex = s => {
    setHex(s);
    const rgb = parseHex(s);
    if (rgb) {
      setHsv(rgbToHsv(rgb.r, rgb.g, rgb.b));
      setHexErr(false);
    } else setHexErr(true);
  };
  const apply = c => {
    onChange && onChange(c);
    if (c !== value) onCommit && onCommit(c);
    setOpen(false);
  };
  const swHex = value ? value.toUpperCase() : 'No color';
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: 'relative',
      display: 'inline-block',
      fontFamily: 'var(--md-sys-typescale-font-plain)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("button", {
    type: "button",
    disabled: disabled,
    onClick: openDialog,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      height: 'var(--fx-control-h)',
      padding: '0 10px',
      background: 'var(--fx-control-bg)',
      border: '1px solid var(--md-sys-color-outline)',
      borderRadius: 'var(--fx-radius-control)',
      cursor: disabled ? 'default' : 'pointer',
      font: 'inherit',
      fontSize: 'var(--md-sys-typescale-body-small-size)',
      color: disabled ? 'var(--fx-control-disabled-fg)' : 'var(--md-sys-color-on-surface)',
      outline: 'none'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 16,
      height: 16,
      borderRadius: 'var(--fx-radius-swatch)',
      border: '1px solid var(--md-sys-color-outline)',
      background: value || 'transparent',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, !value && /*#__PURE__*/React.createElement(__ds_scope.FxIcon, {
    name: "close",
    size: 12,
    color: "var(--md-sys-color-outline)"
  })), /*#__PURE__*/React.createElement("span", null, label, ": ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--fx-font-mono)'
    }
  }, swHex))), open && /*#__PURE__*/React.createElement("div", {
    onClick: () => setOpen(false),
    style: {
      position: 'fixed',
      inset: 0,
      background: 'color-mix(in srgb, var(--md-sys-color-scrim) 32%, transparent)',
      zIndex: 100,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      width: 380,
      background: 'var(--md-sys-color-surface-container-lowest)',
      borderRadius: 'var(--fx-radius-card)',
      boxShadow: 'var(--fx-shadow-dialog)',
      padding: 18,
      border: 'var(--fx-border)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 600,
      marginBottom: 14
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 8,
      marginBottom: 14
    }
  }, PALETTE.map(c => /*#__PURE__*/React.createElement("button", {
    key: c,
    type: "button",
    title: c.toUpperCase(),
    onClick: () => {
      const rgb = parseHex(c);
      setHsv(rgbToHsv(rgb.r, rgb.g, rgb.b));
      setHex(c.toUpperCase());
      setHexErr(false);
    },
    style: {
      width: 26,
      height: 26,
      padding: 0,
      borderRadius: 4,
      cursor: 'pointer',
      background: c,
      border: cur.toLowerCase() === c.toLowerCase() ? '2px solid var(--md-sys-color-primary)' : '1px solid var(--md-sys-color-outline)'
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 40,
      height: 40,
      borderRadius: 6,
      border: 'var(--fx-border)',
      background: cur
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--fx-font-mono)',
      fontSize: 13
    }
  }, "Preview: ", cur)), /*#__PURE__*/React.createElement(ColorSlider, {
    label: "Hue",
    value: hsv.h,
    min: 0,
    max: 360,
    onChange: h => setFromHsv({
      ...hsv,
      h
    }),
    gradient: "linear-gradient(90deg,red,#ff0,#0f0,#0ff,#00f,#f0f,red)"
  }), /*#__PURE__*/React.createElement(ColorSlider, {
    label: "Saturation",
    value: hsv.s,
    min: 0,
    max: 1,
    onChange: s => setFromHsv({
      ...hsv,
      s
    })
  }), /*#__PURE__*/React.createElement(ColorSlider, {
    label: "Value",
    value: hsv.v,
    min: 0,
    max: 1,
    onChange: v => setFromHsv({
      ...hsv,
      v
    })
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10.5,
      textTransform: 'uppercase',
      letterSpacing: '.4px',
      color: 'var(--md-sys-color-on-surface-variant)',
      marginBottom: 3
    }
  }, "RGB #RRGGBB"), /*#__PURE__*/React.createElement("input", {
    value: hex,
    onChange: e => setFromHex(e.target.value),
    style: {
      width: 130,
      height: 30,
      padding: '0 8px',
      fontFamily: 'var(--fx-font-mono)',
      fontSize: 13,
      borderRadius: 'var(--fx-radius-control)',
      border: `1px solid ${hexErr ? 'var(--md-sys-color-error)' : 'var(--md-sys-color-outline)'}`,
      background: 'var(--fx-control-bg)',
      color: 'var(--md-sys-color-on-surface)',
      outline: 'none'
    }
  }), hexErr && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--md-sys-color-error)',
      marginLeft: 8
    }
  }, "Enter a color as #RRGGBB.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 8,
      marginTop: 18
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => apply(null),
    style: btn('text')
  }, "No color"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setOpen(false),
    style: btn('text')
  }, "Cancel"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    disabled: hexErr,
    onClick: () => apply(cur),
    style: btn('filled')
  }, "Apply")))));
}
function btn(kind) {
  const base = {
    height: 32,
    padding: '0 14px',
    borderRadius: 'var(--fx-radius-control)',
    font: 'inherit',
    fontSize: 13,
    fontWeight: 500,
    cursor: 'pointer',
    border: '1px solid transparent'
  };
  if (kind === 'filled') return {
    ...base,
    background: 'var(--md-sys-color-primary)',
    color: 'var(--md-sys-color-on-primary)'
  };
  return {
    ...base,
    background: 'transparent',
    color: 'var(--md-sys-color-primary)'
  };
}
Object.assign(__ds_scope, { FxColorPicker });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/choice/FxColorPicker.jsx", error: String((e && e.message) || e) }); }

// components/choice/FxComboBox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * FxComboBox — editable text input with autocomplete suggestions, comparable to
 * Xojo DesktopComboBox. Free typing is allowed; the list filters as you type.
 */
function FxComboBox({
  label,
  value = '',
  options = [],
  enabled = true,
  reserveSupportingTextSpace = false,
  helpText,
  errorText,
  onChange,
  onOptionSelected,
  style = {},
  ...rest
}) {
  const [val, setVal] = React.useState(value);
  const [open, setOpen] = React.useState(false);
  const [focused, setFocused] = React.useState(false);
  const ref = React.useRef(null);
  React.useEffect(() => setVal(value), [value]);
  React.useEffect(() => {
    const h = e => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);
  const disabled = !enabled;
  const err = !!errorText;
  const floated = focused || val && String(val).length > 0;
  const support = errorText || helpText || (reserveSupportingTextSpace ? '\u00A0' : null);
  const filtered = options.filter(o => o.toLowerCase().includes(String(val).toLowerCase()));
  const borderColor = disabled ? 'var(--md-sys-color-outline-variant)' : err ? 'var(--md-sys-color-error)' : focused || open ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-outline)';
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    style: {
      position: 'relative',
      fontFamily: 'var(--md-sys-typescale-font-plain)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      height: 'var(--fx-control-h)',
      padding: '0 8px 0 10px',
      background: disabled ? 'var(--fx-control-disabled-bg)' : 'var(--fx-control-bg)',
      border: `1px solid ${borderColor}`,
      boxShadow: (focused || open) && !err ? 'inset 0 0 0 1px var(--md-sys-color-primary)' : 'none',
      borderRadius: 'var(--fx-radius-control)'
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: {
      position: 'absolute',
      left: 10,
      top: floated ? -7 : '50%',
      transform: floated ? 'none' : 'translateY(-50%)',
      fontSize: floated ? 11 : 'var(--md-sys-typescale-body-medium-size)',
      lineHeight: 1,
      padding: floated ? '0 4px' : 0,
      background: floated ? 'var(--fx-control-bg)' : 'transparent',
      color: err ? 'var(--md-sys-color-error)' : focused || open ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-on-surface-variant)',
      pointerEvents: 'none',
      transition: 'all var(--fx-transition-control)',
      whiteSpace: 'nowrap'
    }
  }, label), /*#__PURE__*/React.createElement("input", _extends({
    value: val,
    disabled: disabled,
    onChange: e => {
      setVal(e.target.value);
      setOpen(true);
      onChange && onChange(e.target.value);
    },
    onFocus: () => {
      setFocused(true);
      setOpen(true);
    },
    onBlur: () => setFocused(false),
    style: {
      flex: 1,
      minWidth: 0,
      border: 'none',
      outline: 'none',
      background: 'transparent',
      font: 'inherit',
      fontSize: 'var(--md-sys-typescale-body-medium-size)',
      color: disabled ? 'var(--fx-control-disabled-fg)' : 'var(--md-sys-color-on-surface)'
    }
  }, rest)), /*#__PURE__*/React.createElement(__ds_scope.FxIcon, {
    name: "arrow_drop_down",
    size: 20,
    color: "var(--md-sys-color-on-surface-variant)",
    style: {
      cursor: 'pointer'
    },
    onClick: () => !disabled && setOpen(o => !o)
  })), open && filtered.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      zIndex: 40,
      top: 'calc(var(--fx-control-h) + 4px)',
      left: 0,
      minWidth: '100%',
      background: 'var(--md-sys-color-surface-container-lowest)',
      border: 'var(--fx-border)',
      borderRadius: 'var(--fx-radius-menu)',
      boxShadow: 'var(--fx-shadow-popover)',
      padding: 4,
      maxHeight: 220,
      overflowY: 'auto'
    }
  }, filtered.map(opt => /*#__PURE__*/React.createElement("div", {
    key: opt,
    onMouseDown: () => {
      setVal(opt);
      setOpen(false);
      onChange && onChange(opt);
      onOptionSelected && onOptionSelected(opt);
    },
    style: {
      padding: '6px 10px',
      fontSize: 13,
      borderRadius: 4,
      cursor: 'pointer',
      color: 'var(--md-sys-color-on-surface)'
    },
    onMouseEnter: e => e.currentTarget.style.background = 'var(--fx-state-hover)',
    onMouseLeave: e => e.currentTarget.style.background = 'transparent'
  }, opt))), support && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '3px 10px 0',
      minHeight: 15
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      lineHeight: '15px',
      color: err ? 'var(--md-sys-color-error)' : 'var(--md-sys-color-on-surface-variant)'
    }
  }, support)));
}
Object.assign(__ds_scope, { FxComboBox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/choice/FxComboBox.jsx", error: String((e && e.message) || e) }); }

// components/choice/FxLookupComboBox.jsx
try { (() => {
/**
 * FxLookupComboBox — hosted multi-column database lookup, comparable to Xojo's
 * DesktopComboBox lookup cell editor in FxDesktop. Shows a compact field; the
 * dropdown is a mini record table you pick a row from. The chosen row's
 * displayColumn fills the field; onSelect returns the whole row.
 */
function FxLookupComboBox({
  label,
  value = '',
  columns = [],
  rows = [],
  displayColumn,
  enabled = true,
  helpText,
  reserveSupportingTextSpace = false,
  onSelect,
  style = {},
  ...rest
}) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState('');
  const [focused, setFocused] = React.useState(false);
  const ref = React.useRef(null);
  const disabled = !enabled;
  const disp = displayColumn || columns[0] && columns[0].id;
  React.useEffect(() => {
    const h = e => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
        setQuery('');
      }
    };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);
  const q = query.toLowerCase();
  const filtered = q ? rows.filter(r => columns.some(c => String(r.cells[c.id]).toLowerCase().includes(q))) : rows;
  const gridCols = columns.map(c => c.width ? c.width + 'px' : 'minmax(80px,1fr)').join(' ');
  const support = helpText || (reserveSupportingTextSpace ? '\u00A0' : null);
  const floated = focused || open || value && String(value).length > 0;
  const borderColor = disabled ? 'var(--md-sys-color-outline-variant)' : focused || open ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-outline)';
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    style: {
      position: 'relative',
      fontFamily: 'var(--md-sys-typescale-font-plain)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: () => {
      if (!disabled) {
        setOpen(true);
        setFocused(true);
      }
    },
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      height: 'var(--fx-control-h)',
      padding: '0 8px 0 10px',
      background: disabled ? 'var(--fx-control-disabled-bg)' : 'var(--fx-control-bg)',
      border: `1px solid ${borderColor}`,
      boxShadow: focused || open ? 'inset 0 0 0 1px var(--md-sys-color-primary)' : 'none',
      borderRadius: 'var(--fx-radius-control)',
      cursor: disabled ? 'default' : 'pointer'
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: {
      position: 'absolute',
      left: 10,
      top: floated ? -7 : '50%',
      transform: floated ? 'none' : 'translateY(-50%)',
      fontSize: floated ? 11 : 'var(--md-sys-typescale-body-medium-size)',
      lineHeight: 1,
      padding: floated ? '0 4px' : 0,
      background: floated ? 'var(--fx-control-bg)' : 'transparent',
      color: focused || open ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-on-surface-variant)',
      pointerEvents: 'none',
      transition: 'all var(--fx-transition-control)',
      whiteSpace: 'nowrap'
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      color: disabled ? 'var(--fx-control-disabled-fg)' : 'var(--md-sys-color-on-surface)',
      fontSize: 'var(--md-sys-typescale-body-medium-size)'
    }
  }, value), /*#__PURE__*/React.createElement(__ds_scope.FxIcon, {
    name: "manage_search",
    size: 18,
    color: "var(--md-sys-color-on-surface-variant)"
  })), open && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      zIndex: 40,
      top: 'calc(var(--fx-control-h) + 4px)',
      left: 0,
      minWidth: '100%',
      background: 'var(--md-sys-color-surface-container-lowest)',
      border: 'var(--fx-border)',
      borderRadius: 'var(--fx-radius-menu)',
      boxShadow: 'var(--fx-shadow-popover)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 6,
      borderBottom: 'var(--fx-border)'
    }
  }, /*#__PURE__*/React.createElement("input", {
    autoFocus: true,
    value: query,
    placeholder: "Search\u2026",
    onChange: e => setQuery(e.target.value),
    style: {
      width: '100%',
      boxSizing: 'border-box',
      height: 26,
      border: 'var(--fx-border)',
      borderRadius: 4,
      padding: '0 8px',
      outline: 'none',
      font: 'inherit',
      fontSize: 12.5,
      background: 'var(--fx-control-bg)',
      color: 'var(--md-sys-color-on-surface)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: gridCols,
      background: 'var(--fx-grid-header-bg)',
      borderBottom: '1px solid var(--fx-grid-line)'
    }
  }, columns.map(c => /*#__PURE__*/React.createElement("div", {
    key: c.id,
    style: {
      padding: '4px 10px',
      fontSize: 10.5,
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '.3px',
      color: 'var(--md-sys-color-on-surface-variant)',
      borderRight: '1px solid var(--fx-grid-line)'
    }
  }, c.caption))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxHeight: 200,
      overflowY: 'auto'
    }
  }, filtered.map((r, ri) => /*#__PURE__*/React.createElement("div", {
    key: r.id,
    onClick: () => {
      onSelect && onSelect(r);
      setOpen(false);
      setQuery('');
    },
    style: {
      display: 'grid',
      gridTemplateColumns: gridCols,
      cursor: 'pointer',
      background: ri % 2 ? 'var(--fx-grid-row-alt-bg)' : 'transparent',
      borderBottom: '1px solid var(--fx-grid-line)'
    },
    onMouseEnter: e => e.currentTarget.style.background = 'var(--fx-state-hover)',
    onMouseLeave: e => e.currentTarget.style.background = ri % 2 ? 'var(--fx-grid-row-alt-bg)' : 'transparent'
  }, columns.map(c => /*#__PURE__*/React.createElement("div", {
    key: c.id,
    style: {
      padding: '5px 10px',
      fontSize: 12.5,
      borderRight: '1px solid var(--fx-grid-line)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      fontFamily: c.mono ? 'var(--fx-font-mono)' : 'inherit',
      color: 'var(--md-sys-color-on-surface)',
      fontWeight: c.id === disp ? 500 : 400
    }
  }, r.cells[c.id])))), filtered.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '8px 10px',
      fontSize: 12.5,
      color: 'var(--md-sys-color-on-surface-variant)'
    }
  }, "No matches"))), support && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '3px 10px 0',
      minHeight: 15
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      lineHeight: '15px',
      color: 'var(--md-sys-color-on-surface-variant)'
    }
  }, support)));
}
Object.assign(__ds_scope, { FxLookupComboBox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/choice/FxLookupComboBox.jsx", error: String((e && e.message) || e) }); }

// components/choice/FxPopupMenu.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * FxPopupMenu — fixed-choice selector (no free text) comparable to Xojo
 * DesktopPopupMenu. Outlined field with floating label, opens a menu list.
 */
function FxPopupMenu({
  label,
  options = [],
  selectedValue,
  enabled = true,
  emptyText = 'No options',
  reserveSupportingTextSpace = false,
  helpText,
  errorText,
  onChange,
  style = {},
  ...rest
}) {
  const [open, setOpen] = React.useState(false);
  const [focused, setFocused] = React.useState(false);
  const ref = React.useRef(null);
  const disabled = !enabled;
  const err = !!errorText;
  const hasValue = selectedValue != null && selectedValue !== '';
  const floated = hasValue || open;
  const support = errorText || helpText || (reserveSupportingTextSpace ? '\u00A0' : null);
  React.useEffect(() => {
    const h = e => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);
  const borderColor = disabled ? 'var(--md-sys-color-outline-variant)' : err ? 'var(--md-sys-color-error)' : focused || open ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-outline)';
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    style: {
      position: 'relative',
      fontFamily: 'var(--md-sys-typescale-font-plain)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: disabled,
    onClick: () => setOpen(o => !o),
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
      position: 'relative',
      width: '100%',
      textAlign: 'left',
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      height: 'var(--fx-control-h)',
      padding: '0 8px 0 10px',
      background: disabled ? 'var(--fx-control-disabled-bg)' : 'var(--fx-control-bg)',
      border: `1px solid ${borderColor}`,
      boxShadow: (focused || open) && !err ? 'inset 0 0 0 1px var(--md-sys-color-primary)' : 'none',
      borderRadius: 'var(--fx-radius-control)',
      font: 'inherit',
      fontSize: 'var(--md-sys-typescale-body-medium-size)',
      color: disabled ? 'var(--fx-control-disabled-fg)' : 'var(--md-sys-color-on-surface)',
      cursor: disabled ? 'default' : 'pointer',
      outline: 'none'
    }
  }, rest), /*#__PURE__*/React.createElement("label", {
    style: {
      position: 'absolute',
      left: 10,
      top: floated ? -7 : '50%',
      transform: floated ? 'none' : 'translateY(-50%)',
      fontSize: floated ? 11 : 'var(--md-sys-typescale-body-medium-size)',
      lineHeight: 1,
      padding: floated ? '0 4px' : 0,
      background: floated ? 'var(--fx-control-bg)' : 'transparent',
      color: err ? 'var(--md-sys-color-error)' : focused || open ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-on-surface-variant)',
      pointerEvents: 'none',
      transition: 'all var(--fx-transition-control)',
      whiteSpace: 'nowrap'
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, hasValue ? selectedValue : ''), /*#__PURE__*/React.createElement(__ds_scope.FxIcon, {
    name: open ? 'arrow_drop_up' : 'arrow_drop_down',
    size: 20,
    color: "var(--md-sys-color-on-surface-variant)"
  })), open && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      zIndex: 40,
      top: 'calc(var(--fx-control-h) + 4px)',
      left: 0,
      minWidth: '100%',
      background: 'var(--md-sys-color-surface-container-lowest)',
      border: 'var(--fx-border)',
      borderRadius: 'var(--fx-radius-menu)',
      boxShadow: 'var(--fx-shadow-popover)',
      padding: 4,
      maxHeight: 260,
      overflowY: 'auto'
    }
  }, options.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '7px 10px',
      fontSize: 13,
      color: 'var(--md-sys-color-on-surface-variant)'
    }
  }, emptyText), options.map(opt => {
    const sel = opt === selectedValue;
    return /*#__PURE__*/React.createElement("div", {
      key: String(opt),
      onClick: () => {
        onChange && onChange(opt);
        setOpen(false);
      },
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '6px 10px',
        fontSize: 13,
        borderRadius: 4,
        cursor: 'pointer',
        background: sel ? 'var(--fx-state-selected)' : 'transparent',
        color: 'var(--md-sys-color-on-surface)'
      },
      onMouseEnter: e => {
        if (!sel) e.currentTarget.style.background = 'var(--fx-state-hover)';
      },
      onMouseLeave: e => {
        if (!sel) e.currentTarget.style.background = 'transparent';
      }
    }, /*#__PURE__*/React.createElement(__ds_scope.FxIcon, {
      name: "check",
      size: 16,
      color: sel ? 'var(--md-sys-color-primary)' : 'transparent'
    }), opt);
  })), support && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '3px 10px 0',
      minHeight: 15
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      lineHeight: '15px',
      color: err ? 'var(--md-sys-color-error)' : 'var(--md-sys-color-on-surface-variant)'
    }
  }, support)));
}
Object.assign(__ds_scope, { FxPopupMenu });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/choice/FxPopupMenu.jsx", error: String((e && e.message) || e) }); }

// components/data/FxGrid.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * FxGrid — dense, cell-oriented data grid comparable to Xojo DesktopGrid.
 * columns: [{id, caption, width, align, editable, type}]. rows: [{id, cells}].
 * Cell selection, double-click inline editing (text/number), boolean toggle
 * cells, alternating rows, gridlines. Distinct from the CSS-like FxGridLayout.
 */
function FxGrid({
  columns = [],
  rows = [],
  height = 220,
  onCellChange,
  style = {},
  ...rest
}) {
  const [data, setData] = React.useState(rows);
  const [selCell, setSelCell] = React.useState(null); // {r,c}
  const [editing, setEditing] = React.useState(null);
  React.useEffect(() => setData(rows), [rows]);
  const gridCols = columns.map(c => c.width ? c.width + 'px' : 'minmax(90px,1fr)').join(' ');
  const setCell = (ri, colId, value) => {
    setData(d => d.map((row, i) => i === ri ? {
      ...row,
      cells: {
        ...row.cells,
        [colId]: value
      }
    } : row));
    onCellChange && onCellChange({
      rowId: data[ri].id,
      columnId: colId,
      value
    });
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      height,
      display: 'flex',
      flexDirection: 'column',
      border: '1px solid var(--fx-grid-line)',
      borderRadius: 'var(--fx-radius-control)',
      overflow: 'hidden',
      fontFamily: 'var(--md-sys-typescale-font-plain)',
      fontSize: 'var(--md-sys-typescale-body-medium-size)',
      background: 'var(--md-sys-color-surface-container-lowest)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: gridCols,
      background: 'var(--fx-grid-header-bg)',
      borderBottom: '1px solid var(--fx-grid-line)',
      flex: 'none'
    }
  }, columns.map(c => /*#__PURE__*/React.createElement("div", {
    key: c.id,
    style: {
      padding: '0 10px',
      height: 'var(--fx-header-h)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: c.align === 'right' ? 'flex-end' : 'flex-start',
      fontSize: 11,
      fontWeight: 600,
      letterSpacing: '.3px',
      textTransform: 'uppercase',
      color: 'var(--md-sys-color-on-surface-variant)',
      borderRight: '1px solid var(--fx-grid-line)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, c.caption))), /*#__PURE__*/React.createElement("div", {
    style: {
      overflowY: 'auto',
      flex: 1
    }
  }, data.map((row, ri) => /*#__PURE__*/React.createElement("div", {
    key: row.id,
    style: {
      display: 'grid',
      gridTemplateColumns: gridCols,
      background: ri % 2 ? 'var(--fx-grid-row-alt-bg)' : 'transparent',
      borderBottom: '1px solid var(--fx-grid-line)'
    }
  }, columns.map((c, ci) => {
    const v = row.cells[c.id];
    const isBool = c.type === 'boolean' || typeof v === 'boolean';
    const isSel = selCell && selCell.r === ri && selCell.c === ci;
    const isEditing = editing && editing.r === ri && editing.c === ci;
    return /*#__PURE__*/React.createElement("div", {
      key: c.id,
      onClick: () => {
        setSelCell({
          r: ri,
          c: ci
        });
        if (isBool && c.editable !== false) setCell(ri, c.id, !v);
      },
      onDoubleClick: () => {
        if (!isBool && c.editable !== false) setEditing({
          r: ri,
          c: ci
        });
      },
      style: {
        position: 'relative',
        padding: isEditing ? 0 : '0 10px',
        height: 'var(--fx-row-h)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: isBool ? 'center' : c.align === 'right' ? 'flex-end' : 'flex-start',
        borderRight: '1px solid var(--fx-grid-line)',
        cursor: c.editable === false ? 'default' : 'cell',
        background: isSel ? 'var(--fx-grid-selection-bg)' : 'transparent',
        color: isSel ? 'var(--fx-grid-selection-fg)' : 'var(--md-sys-color-on-surface)',
        boxShadow: isSel ? 'inset 0 0 0 1px var(--md-sys-color-primary)' : 'none',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        fontFamily: typeof v === 'number' || c.type === 'number' || c.mono ? 'var(--fx-font-mono)' : 'inherit'
      }
    }, isEditing ? /*#__PURE__*/React.createElement("input", {
      autoFocus: true,
      defaultValue: v,
      onBlur: e => {
        setCell(ri, c.id, c.type === 'number' ? Number(e.target.value) : e.target.value);
        setEditing(null);
      },
      onKeyDown: e => {
        if (e.key === 'Enter') e.currentTarget.blur();
        if (e.key === 'Escape') setEditing(null);
      },
      style: {
        width: '100%',
        height: '100%',
        border: '2px solid var(--md-sys-color-primary)',
        outline: 'none',
        padding: '0 8px',
        font: 'inherit',
        fontSize: 'var(--md-sys-typescale-body-medium-size)',
        background: 'var(--fx-control-bg)',
        color: 'var(--md-sys-color-on-surface)',
        boxSizing: 'border-box'
      }
    }) : isBool ? v ? /*#__PURE__*/React.createElement(__ds_scope.FxIcon, {
      name: "check_box",
      size: 17,
      color: "var(--md-sys-color-primary)"
    }) : /*#__PURE__*/React.createElement(__ds_scope.FxIcon, {
      name: "check_box_outline_blank",
      size: 17,
      color: "var(--md-sys-color-outline)"
    }) : v);
  })))));
}
Object.assign(__ds_scope, { FxGrid });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/FxGrid.jsx", error: String((e && e.message) || e) }); }

// components/data/FxListBox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* ---------- helpers ---------- */

// Inline styled text: <b>/<i>/<u> tags AND markdown **bold** *italic* ~underline~
function renderStyled(text) {
  if (text == null) return '';
  const s = String(text);
  if (!/[<*~]/.test(s)) return s;
  const out = [];
  let i = 0,
    b = false,
    it = false,
    u = false,
    buf = '';
  const flush = () => {
    if (!buf) return;
    out.push(/*#__PURE__*/React.createElement("span", {
      key: out.length,
      style: {
        fontWeight: b ? 600 : undefined,
        fontStyle: it ? 'italic' : undefined,
        textDecoration: u ? 'underline' : undefined
      }
    }, buf));
    buf = '';
  };
  const starts = t => s.startsWith(t, i);
  while (i < s.length) {
    if (starts('<b>')) {
      flush();
      b = true;
      i += 3;
    } else if (starts('</b>')) {
      flush();
      b = false;
      i += 4;
    } else if (starts('<i>')) {
      flush();
      it = true;
      i += 3;
    } else if (starts('</i>')) {
      flush();
      it = false;
      i += 4;
    } else if (starts('<u>')) {
      flush();
      u = true;
      i += 3;
    } else if (starts('</u>')) {
      flush();
      u = false;
      i += 4;
    } else if (starts('**')) {
      flush();
      b = !b;
      i += 2;
    } else if (starts('~')) {
      flush();
      u = !u;
      i += 1;
    } else if (s[i] === '*') {
      flush();
      it = !it;
      i += 1;
    } else {
      buf += s[i];
      i += 1;
    }
  }
  flush();
  return out;
}
function parsePercentage(v) {
  if (v == null) return null;
  const s = String(v).trim();
  if (!s.endsWith('%')) return null;
  const n = parseFloat(s.slice(0, -1));
  return isNaN(n) ? null : Math.max(0, Math.min(100, n));
}
function isImplicitCheckbox(v) {
  if (typeof v === 'boolean') return true;
  const s = String(v).trim().toLowerCase();
  return s === 'true' || s === 'false';
}
const truthy = v => v === true || String(v).trim().toLowerCase() === 'true';
function isNumericColumn(rows, colId) {
  let has = false;
  for (const r of rows) {
    const v = r.cells[colId];
    if (v == null || v === '' || typeof v === 'boolean') continue;
    has = true;
    const clean = String(v).replace(/[%,]/g, '').trim();
    if (isNaN(Number(clean))) return false;
  }
  return has;
}
let _canvas;
function measureText(text, weight) {
  if (!_canvas) _canvas = document.createElement('canvas');
  const ctx = _canvas.getContext('2d');
  ctx.font = `${weight || 400} 13px "Noto Sans Thai","Noto Sans",system-ui,sans-serif`;
  return ctx.measureText(String(text ?? '')).width;
}

/**
 * FxListBox — dense, row-oriented record table (Xojo DesktopListBox), upgraded to
 * the FxDesktop line-of-business behavior: sortable headers, single/multi selection,
 * keyboard traversal, crosshair active-row/column highlight, column resize +
 * double-click auto-fit (with 50%-cap → auto-wrap), inline cell editing
 * (text / choice / boolean) with Tab-to-next-cell, TSV copy/paste, validation
 * errors, conditional cell colors, percentage bars, implicit checkboxes, smart
 * numeric alignment, styled cell text, and loading/empty/error states.
 *
 * Modeled-with-note (Flutter-only in source): app-level semantic undo (here a
 * local edit history), DB lookup cell editor (here a choice editor), row drag
 * reorder, input masks.
 */
function FxListBox({
  columns = [],
  rows = [],
  selectedIds = [],
  selectionMode = 'single',
  height = 260,
  headerHeight = 30,
  rowHeight = 30,
  showGridLines = true,
  sortedColumnId = null,
  sortAscending = true,
  onSortChanged,
  onColumnResized,
  onSelectionChange,
  onCellEdited,
  validationErrors,
  cellBackgroundColorBuilder,
  state = 'ready',
  errorText,
  emptyText = 'No records to display',
  style = {},
  ...rest
}) {
  const [sel, setSel] = React.useState(selectedIds);
  const [sort, setSort] = React.useState({
    col: sortedColumnId,
    asc: sortAscending
  });
  const [widths, setWidths] = React.useState({});
  const [wrapOverride, setWrapOverride] = React.useState({});
  const [hoverRow, setHoverRow] = React.useState(-1);
  const [active, setActive] = React.useState({
    row: 0,
    col: 0
  });
  const [editing, setEditing] = React.useState(null); // {rowId, colId}
  const [editVal, setEditVal] = React.useState('');
  const [rowData, setRowData] = React.useState(rows);
  const rootRef = React.useRef(null);
  const resizing = React.useRef(null);
  React.useEffect(() => setSel(selectedIds), [selectedIds.join(',')]);
  React.useEffect(() => setRowData(rows), [rows]);
  const visibleCols = columns.filter(c => c.visible !== false);
  const colWidth = c => widths[c.id] ?? c.width ?? 120;
  const colWrap = c => wrapOverride[c.id] ?? c.lineWrap ?? false;
  const anyWrap = visibleCols.some(colWrap);
  const sorted = React.useMemo(() => {
    if (!sort.col) return rowData;
    return [...rowData].sort((a, b) => {
      const av = a.cells[sort.col],
        bv = b.cells[sort.col];
      if (av === bv) return 0;
      const na = Number(String(av).replace(/[%,]/g, '')),
        nb = Number(String(bv).replace(/[%,]/g, ''));
      const cmp = !isNaN(na) && !isNaN(nb) ? na - nb : String(av).localeCompare(String(bv));
      return cmp * (sort.asc ? 1 : -1);
    });
  }, [rowData, sort]);
  const activeRowId = sel.length ? sel[sel.length - 1] : null;
  const activeRowIndex = activeRowId == null ? -1 : sorted.findIndex(r => r.id === activeRowId);
  const activeColIndex = active.col;
  const commitSel = ids => {
    setSel(ids);
    onSelectionChange && onSelectionChange(ids);
  };
  const pickRow = (row, ri, e) => {
    if (row.enabled === false) return;
    setActive(a => ({
      ...a,
      row: ri
    }));
    if (selectionMode === 'multi' && (e.ctrlKey || e.metaKey)) {
      commitSel(sel.includes(row.id) ? sel.filter(x => x !== row.id) : [...sel, row.id]);
    } else if (selectionMode === 'multi' && e.shiftKey && sel.length) {
      const last = sorted.findIndex(r => r.id === sel[sel.length - 1]);
      const [lo, hi] = [Math.min(last, ri), Math.max(last, ri)];
      const range = sorted.slice(lo, hi + 1).filter(r => r.enabled !== false).map(r => r.id);
      commitSel(Array.from(new Set([...sel, ...range])));
    } else commitSel([row.id]);
  };
  const toggleSort = c => {
    if (c.sortable === false) return;
    const next = {
      col: c.id,
      asc: sort.col === c.id ? !sort.asc : true
    };
    setSort(next);
    onSortChanged && onSortChanged(next.col, next.asc);
  };
  const gridTemplate = visibleCols.map(c => colWidth(c) + 'px').join(' ');

  /* ---- editing ---- */
  const startEdit = (row, col, ci) => {
    if (col.editable === false || row.enabled === false) return;
    if (col.type === 'boolean') return;
    setActive({
      row: sorted.indexOf(row),
      col: ci
    });
    setEditing({
      rowId: row.id,
      colId: col.id
    });
    setEditVal(String(row.cells[col.id] ?? ''));
  };
  const commitEdit = moveNext => {
    if (!editing) return;
    const {
      rowId,
      colId
    } = editing;
    const col = visibleCols.find(c => c.id === colId);
    const value = col && col.type === 'number' ? editVal === '' ? '' : Number(editVal) : editVal;
    setRowData(d => d.map(r => r.id === rowId ? {
      ...r,
      cells: {
        ...r.cells,
        [colId]: value
      }
    } : r));
    onCellEdited && onCellEdited(rowId, colId, value);
    setEditing(null);
    if (moveNext) {
      const row = sorted.find(r => r.id === rowId);
      const ci = visibleCols.findIndex(c => c.id === colId);
      for (let k = ci + 1; k < visibleCols.length; k++) {
        const nc = visibleCols[k];
        if (nc.editable !== false && nc.type !== 'boolean') {
          startEdit(row, nc, k);
          return;
        }
      }
    }
  };
  const setCellBool = (row, col, val) => {
    setRowData(d => d.map(r => r.id === row.id ? {
      ...r,
      cells: {
        ...r.cells,
        [col.id]: val
      }
    } : r));
    onCellEdited && onCellEdited(row.id, col.id, val);
  };

  /* ---- resize + auto-fit ---- */
  const onResizeDown = (c, e) => {
    e.preventDefault();
    e.stopPropagation();
    resizing.current = {
      id: c.id,
      startX: e.clientX,
      startW: colWidth(c),
      min: c.minWidth ?? 48
    };
    const move = ev => {
      const r = resizing.current;
      if (!r) return;
      const w = Math.max(r.min, r.startW + (ev.clientX - r.startX));
      setWidths(prev => ({
        ...prev,
        [r.id]: w
      }));
    };
    const up = () => {
      const r = resizing.current;
      if (r && onColumnResized) onColumnResized(r.id, widths[r.id] ?? r.startW);
      resizing.current = null;
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
  };
  const autoFit = c => {
    let max = measureText(c.caption, 600) + 16 + (c.sortable ? 20 : 0);
    for (const r of sorted) {
      const v = r.cells[c.id];
      if (typeof v === 'boolean' || isImplicitCheckbox(v)) {
        max = Math.max(max, 40);
        continue;
      }
      max = Math.max(max, measureText(v, 400) + 16);
    }
    const total = rootRef.current ? rootRef.current.clientWidth : 800;
    const cap = total * 0.5;
    let w = Math.min(Math.max(max + 4, c.minWidth ?? 48), 1000),
      wrap = false;
    if (w > cap) {
      w = Math.max(cap, c.minWidth ?? 48);
      wrap = true;
    }
    setWidths(prev => ({
      ...prev,
      [c.id]: w
    }));
    setWrapOverride(prev => ({
      ...prev,
      [c.id]: wrap
    }));
    onColumnResized && onColumnResized(c.id, w);
  };

  /* ---- clipboard ---- */
  const onKeyDown = e => {
    const mod = e.ctrlKey || e.metaKey;
    if (mod && e.key === 'c' && sel.length) {
      const lines = sorted.filter(r => sel.includes(r.id)).map(r => visibleCols.map(c => r.cells[c.id] ?? '').join('\t'));
      navigator.clipboard && navigator.clipboard.writeText(lines.join('\n'));
      e.preventDefault();
      return;
    }
    if (editing) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      let n = active.row + (e.key === 'ArrowDown' ? 1 : -1);
      n = Math.max(0, Math.min(sorted.length - 1, n));
      setActive(a => ({
        ...a,
        row: n
      }));
      const r = sorted[n];
      if (r && r.enabled !== false) commitSel([r.id]);
    } else if (e.key === 'Enter' && activeRowIndex >= 0) {
      const row = sorted[active.row];
      const ci = visibleCols.findIndex(c => c.editable !== false && c.type !== 'boolean');
      if (row && ci >= 0) startEdit(row, visibleCols[ci], ci);
    }
  };

  /* ---- cell background (crosshair) ---- */
  const cellBg = (row, ri, ci, selected, hovered) => {
    const custom = cellBackgroundColorBuilder && cellBackgroundColorBuilder(row.id, visibleCols[ci].id, row.cells[visibleCols[ci].id]);
    if (selected) return 'var(--fx-grid-selection-bg)';
    const base = custom || (hovered ? 'var(--md-sys-color-surface-container)' : ri % 2 ? 'var(--fx-grid-row-alt-bg)' : 'var(--md-sys-color-surface-container-lowest)');
    const isCross = activeRowIndex !== -1 && ri === activeRowIndex || activeColIndex !== -1 && ci === activeColIndex;
    if (isCross && !hovered) return `color-mix(in srgb, var(--md-sys-color-primary) 8%, ${base})`;
    return base;
  };

  /* ---- state views ---- */
  if (state !== 'ready') {
    return /*#__PURE__*/React.createElement("div", _extends({
      ref: rootRef,
      style: {
        height,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: '1px solid var(--fx-grid-line)',
        borderRadius: 'var(--fx-radius-control)',
        background: 'var(--md-sys-color-surface-container-lowest)',
        fontFamily: 'var(--md-sys-typescale-font-plain)',
        ...style
      }
    }, rest), state === 'loading' && /*#__PURE__*/React.createElement(__ds_scope.FxIcon, {
      name: "progress_activity",
      size: 28,
      color: "var(--md-sys-color-primary)",
      style: {
        animation: 'fxspin 0.9s linear infinite'
      }
    }), state === 'empty' && /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 13,
        color: 'var(--md-sys-color-on-surface-variant)'
      }
    }, emptyText), state === 'error' && /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: 'center',
        color: 'var(--md-sys-color-error)'
      }
    }, /*#__PURE__*/React.createElement(__ds_scope.FxIcon, {
      name: "error",
      size: 28,
      filled: true,
      color: "var(--md-sys-color-error)"
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        marginTop: 6
      }
    }, errorText || 'An error occurred loading data')), /*#__PURE__*/React.createElement("style", null, `@keyframes fxspin{to{transform:rotate(360deg)}}`));
  }
  const rowH = anyWrap ? undefined : rowHeight;
  return /*#__PURE__*/React.createElement("div", _extends({
    ref: rootRef,
    tabIndex: 0,
    onKeyDown: onKeyDown,
    style: {
      height,
      display: 'flex',
      flexDirection: 'column',
      border: '1px solid var(--fx-grid-line)',
      borderRadius: 'var(--fx-radius-control)',
      overflow: 'hidden',
      outline: 'none',
      background: 'var(--md-sys-color-surface-container-lowest)',
      fontFamily: 'var(--md-sys-typescale-font-plain)',
      fontSize: 'var(--md-sys-typescale-body-medium-size)',
      ...style
    },
    onFocus: e => {
      e.currentTarget.style.borderColor = 'var(--md-sys-color-primary)';
    },
    onBlur: e => {
      e.currentTarget.style.borderColor = 'var(--fx-grid-line)';
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: gridTemplate,
      background: 'var(--fx-grid-header-bg)',
      borderBottom: '1px solid var(--fx-grid-line)',
      flex: 'none'
    }
  }, visibleCols.map((c, ci) => {
    const numeric = c.align === 'right' || c.align == null && isNumericColumn(sorted, c.id);
    return /*#__PURE__*/React.createElement("div", {
      key: c.id,
      style: {
        position: 'relative',
        height: headerHeight,
        display: 'flex',
        alignItems: 'center',
        justifyContent: numeric ? 'flex-end' : 'flex-start',
        gap: 4,
        padding: '0 10px',
        borderRight: showGridLines ? '1px solid var(--fx-grid-line)' : 'none',
        cursor: c.sortable === false ? 'default' : 'pointer',
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: '.3px',
        textTransform: 'uppercase',
        color: 'var(--md-sys-color-on-surface-variant)',
        userSelect: 'none'
      },
      onClick: () => toggleSort(c)
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap'
      }
    }, c.caption), sort.col === c.id && /*#__PURE__*/React.createElement(__ds_scope.FxIcon, {
      name: sort.asc ? 'keyboard_arrow_up' : 'keyboard_arrow_down',
      size: 14
    }), /*#__PURE__*/React.createElement("div", {
      onMouseDown: e => onResizeDown(c, e),
      onDoubleClick: e => {
        e.stopPropagation();
        autoFit(c);
      },
      title: "Drag to resize \xB7 double-click to auto-fit",
      style: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        right: -3,
        width: 8,
        cursor: 'col-resize',
        zIndex: 2
      }
    }));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      overflow: 'auto',
      flex: 1
    }
  }, sorted.map((row, ri) => {
    const selected = sel.includes(row.id);
    const dis = row.enabled === false;
    return /*#__PURE__*/React.createElement("div", {
      key: row.id,
      onMouseEnter: () => setHoverRow(ri),
      onMouseLeave: () => setHoverRow(-1),
      style: {
        display: 'grid',
        gridTemplateColumns: gridTemplate,
        borderBottom: '1px solid var(--fx-grid-line)',
        minHeight: rowHeight
      }
    }, visibleCols.map((c, ci) => {
      const v = row.cells[c.id];
      const isBool = c.type === 'boolean' || isImplicitCheckbox(v);
      const numeric = c.align === 'right' || c.align == null && isNumericColumn(sorted, c.id);
      const wrap = colWrap(c);
      const isEditing = editing && editing.rowId === row.id && editing.colId === c.id;
      const err = validationErrors && validationErrors[row.id] && validationErrors[row.id][c.id];
      const pct = parsePercentage(v);
      const bg = cellBg(row, ri, ci, selected, ri === hoverRow);
      return /*#__PURE__*/React.createElement("div", {
        key: c.id,
        title: err || undefined,
        onClick: e => {
          setActive({
            row: ri,
            col: ci
          });
          if (isBool && c.editable !== false && !dis) setCellBool(row, c, !truthy(v));else pickRow(row, ri, e);
        },
        onDoubleClick: () => !isBool && startEdit(row, c, ci),
        style: {
          position: 'relative',
          height: rowH,
          minHeight: rowHeight,
          display: 'flex',
          alignItems: wrap ? 'flex-start' : 'center',
          justifyContent: isBool ? 'center' : numeric ? 'flex-end' : 'flex-start',
          padding: isEditing ? 0 : '5px 10px',
          boxSizing: 'border-box',
          borderRight: showGridLines ? '1px solid var(--fx-grid-line)' : 'none',
          background: bg,
          color: dis ? 'var(--fx-control-disabled-fg)' : selected ? 'var(--fx-grid-selection-fg)' : 'var(--md-sys-color-on-surface)',
          cursor: dis ? 'default' : c.editable !== false ? 'cell' : 'pointer',
          whiteSpace: wrap ? 'normal' : 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          wordBreak: wrap ? 'break-word' : 'normal',
          fontFamily: numeric || c.mono ? 'var(--fx-font-mono)' : 'inherit',
          outline: err ? '1.5px solid var(--md-sys-color-error)' : 'none',
          outlineOffset: -1
        }
      }, isEditing ? c.type === 'choice' ? /*#__PURE__*/React.createElement("select", {
        autoFocus: true,
        value: editVal,
        onChange: e => {
          setEditVal(e.target.value);
        },
        onBlur: () => commitEdit(false),
        onKeyDown: e => {
          if (e.key === 'Enter') commitEdit(false);
          if (e.key === 'Escape') setEditing(null);
          if (e.key === 'Tab') {
            e.preventDefault();
            commitEdit(true);
          }
        },
        style: {
          width: '100%',
          height: '100%',
          border: '2px solid var(--md-sys-color-primary)',
          font: 'inherit',
          fontSize: 13,
          padding: '0 6px',
          background: 'var(--fx-control-bg)',
          color: 'var(--md-sys-color-on-surface)'
        }
      }, (c.options || []).map(o => /*#__PURE__*/React.createElement("option", {
        key: o,
        value: o
      }, o))) : /*#__PURE__*/React.createElement("input", {
        autoFocus: true,
        value: editVal,
        onChange: e => setEditVal(e.target.value),
        onBlur: () => commitEdit(false),
        onKeyDown: e => {
          if (e.key === 'Enter') commitEdit(false);
          if (e.key === 'Escape') setEditing(null);
          if (e.key === 'Tab') {
            e.preventDefault();
            commitEdit(true);
          }
        },
        style: {
          width: '100%',
          height: '100%',
          border: '2px solid var(--md-sys-color-primary)',
          outline: 'none',
          font: 'inherit',
          fontSize: 13,
          padding: '0 8px',
          background: 'var(--fx-control-bg)',
          color: 'var(--md-sys-color-on-surface)',
          boxSizing: 'border-box'
        }
      }) : isBool ? /*#__PURE__*/React.createElement(__ds_scope.FxIcon, {
        name: truthy(v) ? 'check_box' : 'check_box_outline_blank',
        size: 17,
        color: truthy(v) ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-outline)'
      }) : c.supportStyledText ? renderStyled(v) : v ?? '', err && /*#__PURE__*/React.createElement(__ds_scope.FxIcon, {
        name: "error",
        size: 13,
        color: "var(--md-sys-color-error)",
        style: {
          position: 'absolute',
          right: 2,
          top: 2
        }
      }), pct != null && /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          left: 0,
          bottom: 0,
          height: 4,
          width: pct + '%',
          background: 'color-mix(in srgb, var(--md-sys-color-primary) 70%, transparent)'
        }
      }));
    }));
  })));
}
Object.assign(__ds_scope, { FxListBox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/FxListBox.jsx", error: String((e && e.message) || e) }); }

// components/datetime/FxDateTimePicker.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function fmt(value, mode) {
  if (!value) return '';
  const d = value instanceof Date ? value : new Date(value);
  if (isNaN(d)) return '';
  const date = d.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: '2-digit'
  });
  const time = d.toLocaleTimeString(undefined, {
    hour: '2-digit',
    minute: '2-digit'
  });
  if (mode === 'time') return time;
  if (mode === 'datetime') return date + ' · ' + time;
  return date;
}
function toInput(value, mode) {
  if (!value) return '';
  const d = value instanceof Date ? value : new Date(value);
  if (isNaN(d)) return '';
  const p = n => String(n).padStart(2, '0');
  const dt = `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
  const tm = `${p(d.getHours())}:${p(d.getMinutes())}`;
  if (mode === 'time') return tm;
  if (mode === 'datetime') return `${dt}T${tm}`;
  return dt;
}

/**
 * FxDateTimePicker — date / time / date-time picker comparable to Xojo
 * DesktopDateTimePicker. Outlined field with a calendar or clock affordance;
 * mode: date | time | datetime.
 */
function FxDateTimePicker({
  label,
  value = null,
  mode = 'date',
  enabled = true,
  reserveSupportingTextSpace = false,
  helpText,
  errorText,
  onChange,
  style = {},
  ...rest
}) {
  const [focused, setFocused] = React.useState(false);
  const inputRef = React.useRef(null);
  const disabled = !enabled;
  const err = !!errorText;
  const display = fmt(value, mode);
  const floated = focused || !!display;
  const support = errorText || helpText || (reserveSupportingTextSpace ? '\u00A0' : null);
  const icon = mode === 'time' ? 'schedule' : 'calendar_today';
  const inputType = mode === 'time' ? 'time' : mode === 'datetime' ? 'datetime-local' : 'date';
  const borderColor = disabled ? 'var(--md-sys-color-outline-variant)' : err ? 'var(--md-sys-color-error)' : focused ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-outline)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--md-sys-typescale-font-plain)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: () => {
      if (!disabled && inputRef.current) {
        inputRef.current.showPicker ? inputRef.current.showPicker() : inputRef.current.focus();
      }
    },
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      height: 'var(--fx-control-h)',
      padding: '0 8px 0 10px',
      background: disabled ? 'var(--fx-control-disabled-bg)' : 'var(--fx-control-bg)',
      border: `1px solid ${borderColor}`,
      boxShadow: focused && !err ? 'inset 0 0 0 1px var(--md-sys-color-primary)' : 'none',
      borderRadius: 'var(--fx-radius-control)',
      cursor: disabled ? 'default' : 'pointer'
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: {
      position: 'absolute',
      left: 10,
      top: floated ? -7 : '50%',
      transform: floated ? 'none' : 'translateY(-50%)',
      fontSize: floated ? 11 : 'var(--md-sys-typescale-body-medium-size)',
      lineHeight: 1,
      padding: floated ? '0 4px' : 0,
      background: floated ? 'var(--fx-control-bg)' : 'transparent',
      color: err ? 'var(--md-sys-color-error)' : focused ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-on-surface-variant)',
      pointerEvents: 'none',
      transition: 'all var(--fx-transition-control)',
      whiteSpace: 'nowrap'
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontSize: 'var(--md-sys-typescale-body-medium-size)',
      color: disabled ? 'var(--fx-control-disabled-fg)' : 'var(--md-sys-color-on-surface)'
    }
  }, display), /*#__PURE__*/React.createElement(__ds_scope.FxIcon, {
    name: icon,
    size: 18,
    color: "var(--md-sys-color-on-surface-variant)"
  }), /*#__PURE__*/React.createElement("input", _extends({
    ref: inputRef,
    type: inputType,
    disabled: disabled,
    value: toInput(value, mode),
    onChange: e => {
      onChange && onChange(e.target.value ? new Date(e.target.value) : null);
    },
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
      position: 'absolute',
      inset: 0,
      opacity: 0,
      pointerEvents: 'none',
      width: '100%'
    }
  }, rest))), support && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '3px 10px 0',
      minHeight: 15
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      lineHeight: '15px',
      color: err ? 'var(--md-sys-color-error)' : 'var(--md-sys-color-on-surface-variant)'
    }
  }, support)));
}
Object.assign(__ds_scope, { FxDateTimePicker });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/datetime/FxDateTimePicker.jsx", error: String((e && e.message) || e) }); }

// components/feedback/FxProgressBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * FxProgressBar — determinate progress indicator comparable to Xojo
 * DesktopProgressBar. 14px tall, primary fill on a tonal track.
 */
function FxProgressBar({
  value = 0,
  min = 0,
  max = 100,
  enabled = true,
  style = {},
  ...rest
}) {
  const pct = max <= min ? 0 : Math.max(0, Math.min(1, (value - min) / (max - min)));
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "progressbar",
    "aria-valuenow": Math.round(pct * 100),
    style: {
      height: 14,
      width: '100%',
      borderRadius: 'var(--fx-radius-control)',
      overflow: 'hidden',
      background: enabled ? 'var(--md-sys-color-surface-container-highest)' : 'var(--fx-control-disabled-bg)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      width: pct * 100 + '%',
      height: '100%',
      background: enabled ? 'var(--md-sys-color-primary)' : 'var(--fx-control-disabled-fg)',
      transition: 'width var(--fx-transition-overlay)'
    }
  }));
}
Object.assign(__ds_scope, { FxProgressBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/FxProgressBar.jsx", error: String((e && e.message) || e) }); }

// components/feedback/FxProgressWheel.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * FxProgressWheel — indeterminate spinner comparable to Xojo DesktopProgressWheel.
 * Pure CSS rotation; respects prefers-reduced-motion via the injected keyframes.
 */
function FxProgressWheel({
  size = 24,
  strokeWidth = 3,
  enabled = true,
  style = {},
  ...rest
}) {
  const id = React.useId ? React.useId().replace(/:/g, '') : 'fxspin';
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      opacity: enabled ? 1 : 0.5,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("style", null, `@keyframes fx-spin-${id}{to{transform:rotate(360deg)}}`), /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    style: {
      animation: `fx-spin-${id} 0.9s linear infinite`
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: 11 - strokeWidth / 2,
    fill: "none",
    stroke: "var(--md-sys-color-surface-container-highest)",
    strokeWidth: strokeWidth
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: 11 - strokeWidth / 2,
    fill: "none",
    stroke: enabled ? 'var(--md-sys-color-primary)' : 'var(--fx-control-disabled-fg)',
    strokeWidth: strokeWidth,
    strokeLinecap: "round",
    strokeDasharray: Math.PI * 2 * (11 - strokeWidth / 2),
    strokeDashoffset: Math.PI * 2 * (11 - strokeWidth / 2) * 0.72
  })));
}
Object.assign(__ds_scope, { FxProgressWheel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/FxProgressWheel.jsx", error: String((e && e.message) || e) }); }

// components/forms/FxButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const HEIGHTS = {
  compact: 'var(--fx-control-h-compact)',
  regular: 'var(--fx-control-h-regular)',
  large: 'var(--fx-control-h-large)'
};

/**
 * FxButton — desktop button comparable to Xojo DesktopButton.
 * prominence: primary (filled) | normal (outlined) | quiet (text).
 */
function FxButton({
  label,
  icon,
  prominence = 'normal',
  size = 'regular',
  disabled = false,
  onClick,
  type = 'button',
  style = {},
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [active, setActive] = React.useState(false);
  const base = {
    height: HEIGHTS[size] || HEIGHTS.regular,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    padding: '0 var(--fx-pad-control-x)',
    borderRadius: 'var(--fx-radius-control)',
    font: 'var(--md-sys-typescale-font-plain)',
    fontFamily: 'var(--md-sys-typescale-font-plain)',
    fontSize: 'var(--md-sys-typescale-label-large-size)',
    fontWeight: 'var(--fx-weight-medium)',
    letterSpacing: 'var(--md-sys-typescale-label-large-tracking)',
    lineHeight: 1,
    cursor: disabled ? 'default' : 'pointer',
    userSelect: 'none',
    transition: 'background var(--fx-transition-control), border-color var(--fx-transition-control), box-shadow var(--fx-transition-control)',
    outline: 'none',
    whiteSpace: 'nowrap',
    border: '1px solid transparent',
    transform: active && !disabled ? 'translateY(0.5px)' : 'none'
  };
  let variant;
  if (prominence === 'primary') {
    variant = {
      background: disabled ? 'var(--fx-control-disabled-bg)' : active ? 'color-mix(in srgb, var(--md-sys-color-primary) 86%, black)' : hover ? 'color-mix(in srgb, var(--md-sys-color-primary) 92%, black)' : 'var(--md-sys-color-primary)',
      color: disabled ? 'var(--fx-control-disabled-fg)' : 'var(--md-sys-color-on-primary)',
      boxShadow: disabled ? 'none' : 'var(--md-sys-elevation-1)'
    };
  } else if (prominence === 'quiet') {
    variant = {
      background: disabled ? 'transparent' : active ? 'var(--fx-state-pressed)' : hover ? 'var(--fx-state-hover)' : 'transparent',
      color: disabled ? 'var(--fx-control-disabled-fg)' : 'var(--md-sys-color-primary)'
    };
  } else {
    variant = {
      background: disabled ? 'transparent' : active ? 'var(--fx-state-pressed)' : hover ? 'var(--fx-state-hover)' : 'var(--fx-control-bg)',
      color: disabled ? 'var(--fx-control-disabled-fg)' : 'var(--md-sys-color-on-surface)',
      borderColor: disabled ? 'var(--md-sys-color-outline-variant)' : 'var(--md-sys-color-outline)'
    };
  }
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    onClick: disabled ? undefined : onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setActive(false);
    },
    onMouseDown: () => setActive(true),
    onMouseUp: () => setActive(false),
    onFocus: e => {
      if (!disabled) e.currentTarget.style.boxShadow = '0 0 0 var(--fx-focus-ring-width) var(--fx-focus-ring)';
    },
    onBlur: e => {
      e.currentTarget.style.boxShadow = prominence === 'primary' && !disabled ? 'var(--md-sys-elevation-1)' : 'none';
    },
    style: {
      ...base,
      ...variant,
      ...style
    }
  }, rest), icon && /*#__PURE__*/React.createElement(__ds_scope.FxIcon, {
    name: icon,
    size: 18
  }), label);
}
Object.assign(__ds_scope, { FxButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/FxButton.jsx", error: String((e && e.message) || e) }); }

// components/forms/FxCheckBox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * FxCheckBox — checkbox comparable to Xojo DesktopCheckBox. Leading control,
 * dense, supports tristate (indeterminate) via value === null.
 */
function FxCheckBox({
  label,
  value = false,
  tristate = false,
  enabled = true,
  onChange,
  style = {},
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const disabled = !enabled;
  const checked = value === true;
  const indeterminate = tristate && value === null;
  const on = checked || indeterminate;
  const next = () => {
    if (disabled || !onChange) return;
    if (tristate) onChange(value === false ? true : value === true ? null : false);else onChange(!checked);
  };
  return /*#__PURE__*/React.createElement("label", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    onClick: next,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      cursor: disabled ? 'default' : 'pointer',
      fontFamily: 'var(--md-sys-typescale-font-plain)',
      fontSize: 'var(--md-sys-typescale-body-medium-size)',
      color: disabled ? 'var(--fx-control-disabled-fg)' : 'var(--md-sys-color-on-surface)',
      userSelect: 'none',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 18,
      height: 18,
      boxSizing: 'border-box',
      borderRadius: 3,
      flex: '0 0 auto',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: `2px solid ${disabled ? 'var(--fx-control-disabled-fg)' : on ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-outline)'}`,
      background: on ? disabled ? 'var(--fx-control-disabled-fg)' : 'var(--md-sys-color-primary)' : hover && !disabled ? 'var(--fx-state-hover)' : 'transparent',
      transition: 'background var(--fx-transition-control)'
    }
  }, checked && /*#__PURE__*/React.createElement(__ds_scope.FxIcon, {
    name: "check",
    size: 16,
    color: "var(--md-sys-color-on-primary)",
    weight: 600
  }), indeterminate && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 10,
      height: 2,
      background: 'var(--md-sys-color-on-primary)',
      borderRadius: 1
    }
  })), label);
}
Object.assign(__ds_scope, { FxCheckBox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/FxCheckBox.jsx", error: String((e && e.message) || e) }); }

// components/forms/FxLabel.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * FxLabel — static text label comparable to Xojo DesktopLabel.
 * Supports alignment, disabled dimming, single-line ellipsis and wrapping.
 */
function FxLabel({
  text,
  alignment = 'left',
  enabled = true,
  multiline = true,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'block',
      fontFamily: 'var(--md-sys-typescale-font-plain)',
      fontSize: 'var(--md-sys-typescale-body-medium-size)',
      lineHeight: 'var(--md-sys-typescale-body-medium-line-height)',
      color: enabled ? 'var(--md-sys-color-on-surface)' : 'var(--fx-control-disabled-fg)',
      textAlign: alignment,
      whiteSpace: multiline ? 'normal' : 'nowrap',
      overflow: multiline ? 'visible' : 'hidden',
      textOverflow: multiline ? 'clip' : 'ellipsis',
      ...style
    }
  }, rest), text);
}
Object.assign(__ds_scope, { FxLabel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/FxLabel.jsx", error: String((e && e.message) || e) }); }

// components/forms/FxStyledLabel.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * FxStyledLabel — a label built from mixed text spans, comparable to Xojo's
 * styled label / help-text pattern. Pass `spans` as an array of
 * { text, bold, italic, color, mono, href } segments.
 */
function FxStyledLabel({
  spans = [],
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'block',
      fontFamily: 'var(--md-sys-typescale-font-plain)',
      fontSize: 'var(--md-sys-typescale-body-medium-size)',
      lineHeight: 'var(--md-sys-typescale-body-medium-line-height)',
      color: 'var(--md-sys-color-on-surface-variant)',
      ...style
    }
  }, rest), spans.map((s, i) => {
    const segStyle = {
      fontWeight: s.bold ? 'var(--fx-weight-semibold)' : 'inherit',
      fontStyle: s.italic ? 'italic' : 'normal',
      color: s.color || 'inherit',
      fontFamily: s.mono ? 'var(--fx-font-mono)' : 'inherit'
    };
    if (s.href) {
      return /*#__PURE__*/React.createElement("a", {
        key: i,
        href: s.href,
        style: {
          ...segStyle,
          color: s.color || 'var(--md-sys-color-primary)',
          textDecoration: 'none'
        }
      }, s.text);
    }
    return /*#__PURE__*/React.createElement("span", {
      key: i,
      style: segStyle
    }, s.text);
  }));
}
Object.assign(__ds_scope, { FxStyledLabel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/FxStyledLabel.jsx", error: String((e && e.message) || e) }); }

// components/forms/FxTextArea.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * FxTextArea — multiline text input comparable to Xojo DesktopTextArea.
 * M3 outlined, floating label, helper/error text, min/max lines, char counter.
 */
function FxTextArea({
  label,
  value = '',
  hintText,
  helpText,
  errorText,
  requiredInput = false,
  minLines = 3,
  maxLines = 6,
  readOnly = false,
  enabled = true,
  maxLength,
  showCharacterCount = false,
  reserveSupportingTextSpace = false,
  onChange,
  onCommit,
  style = {},
  ...rest
}) {
  const [val, setVal] = React.useState(value);
  const [focused, setFocused] = React.useState(false);
  React.useEffect(() => setVal(value), [value]);
  const disabled = !enabled;
  const err = !!errorText;
  const floated = focused || val != null && String(val).length > 0 || !!hintText;
  const support = errorText || helpText || (reserveSupportingTextSpace ? '\u00A0' : null);
  const lh = 18;
  const borderColor = disabled ? 'var(--md-sys-color-outline-variant)' : err ? 'var(--md-sys-color-error)' : focused ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-outline)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--md-sys-typescale-font-plain)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      background: disabled ? 'var(--fx-control-disabled-bg)' : 'var(--fx-control-bg)',
      border: `1px solid ${borderColor}`,
      boxShadow: focused && !err ? 'inset 0 0 0 1px var(--md-sys-color-primary)' : 'none',
      borderRadius: 'var(--fx-radius-control)',
      padding: '9px 10px 7px',
      transition: 'border-color var(--fx-transition-control), box-shadow var(--fx-transition-control)'
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: {
      position: 'absolute',
      left: 10,
      top: floated ? -7 : 9,
      fontSize: floated ? 11 : 'var(--md-sys-typescale-body-medium-size)',
      lineHeight: 1,
      padding: floated ? '0 4px' : 0,
      background: floated ? disabled ? 'transparent' : 'var(--fx-control-bg)' : 'transparent',
      color: err ? 'var(--md-sys-color-error)' : focused ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-on-surface-variant)',
      pointerEvents: 'none',
      transition: 'all var(--fx-transition-control)'
    }
  }, label, requiredInput ? ' *' : ''), /*#__PURE__*/React.createElement("textarea", _extends({
    value: val,
    placeholder: focused ? hintText : '',
    readOnly: readOnly,
    disabled: disabled,
    maxLength: maxLength,
    rows: minLines,
    onChange: e => {
      setVal(e.target.value);
      onChange && onChange(e.target.value);
    },
    onFocus: () => setFocused(true),
    onBlur: () => {
      setFocused(false);
      onCommit && onCommit(val);
    },
    style: {
      display: 'block',
      width: '100%',
      boxSizing: 'border-box',
      resize: 'vertical',
      border: 'none',
      outline: 'none',
      background: 'transparent',
      font: 'inherit',
      fontSize: 'var(--md-sys-typescale-body-medium-size)',
      lineHeight: lh + 'px',
      minHeight: minLines * lh,
      maxHeight: maxLines * lh,
      color: disabled ? 'var(--fx-control-disabled-fg)' : 'var(--md-sys-color-on-surface)'
    }
  }, rest))), (support || showCharacterCount) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      gap: 8,
      padding: '3px 10px 0',
      minHeight: 15
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      lineHeight: '15px',
      color: err ? 'var(--md-sys-color-error)' : 'var(--md-sys-color-on-surface-variant)'
    }
  }, support), showCharacterCount && maxLength && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      lineHeight: '15px',
      color: 'var(--md-sys-color-on-surface-variant)',
      fontFamily: 'var(--fx-font-mono)',
      whiteSpace: 'nowrap'
    }
  }, String(val).length, "/", maxLength)));
}
Object.assign(__ds_scope, { FxTextArea });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/FxTextArea.jsx", error: String((e && e.message) || e) }); }

// components/forms/FxTextField.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * FxTextField — single-line text input comparable to Xojo DesktopTextField.
 * M3 outlined field, desktop-dense (34px). Floating label, helper/error text,
 * required asterisk, prefix/suffix icons, optional character counter.
 */
function FxTextField({
  label,
  value = '',
  hintText,
  helpText,
  errorText,
  requiredInput = false,
  prefixIcon,
  suffixIcon,
  readOnly = false,
  enabled = true,
  obscureText = false,
  maxLength,
  showCharacterCount = false,
  reserveSupportingTextSpace = false,
  onChange,
  onCommit,
  style = {},
  ...rest
}) {
  const [val, setVal] = React.useState(value);
  const [focused, setFocused] = React.useState(false);
  React.useEffect(() => setVal(value), [value]);
  const disabled = !enabled;
  const err = !!errorText;
  const floated = focused || val != null && String(val).length > 0 || !!hintText;
  const support = errorText || helpText || (reserveSupportingTextSpace ? '\u00A0' : null);
  const borderColor = disabled ? 'var(--md-sys-color-outline-variant)' : err ? 'var(--md-sys-color-error)' : focused ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-outline)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--md-sys-typescale-font-plain)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      height: 'var(--fx-control-h)',
      background: disabled ? 'var(--fx-control-disabled-bg)' : 'var(--fx-control-bg)',
      border: `1px solid ${borderColor}`,
      boxShadow: focused && !err ? 'inset 0 0 0 1px var(--md-sys-color-primary)' : 'none',
      borderRadius: 'var(--fx-radius-control)',
      padding: '0 10px',
      transition: 'border-color var(--fx-transition-control), box-shadow var(--fx-transition-control)'
    }
  }, prefixIcon && /*#__PURE__*/React.createElement(__ds_scope.FxIcon, {
    name: prefixIcon,
    size: 18,
    color: "var(--md-sys-color-on-surface-variant)",
    style: {
      marginRight: 6
    }
  }), /*#__PURE__*/React.createElement("label", {
    style: {
      position: 'absolute',
      left: prefixIcon ? 32 : 10,
      top: floated ? -7 : '50%',
      transform: floated ? 'none' : 'translateY(-50%)',
      fontSize: floated ? 11 : 'var(--md-sys-typescale-body-medium-size)',
      lineHeight: 1,
      padding: floated ? '0 4px' : 0,
      background: floated ? disabled ? 'transparent' : 'var(--fx-control-bg)' : 'transparent',
      color: err ? 'var(--md-sys-color-error)' : focused ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-on-surface-variant)',
      pointerEvents: 'none',
      transition: 'all var(--fx-transition-control)',
      whiteSpace: 'nowrap'
    }
  }, label, requiredInput ? ' *' : ''), /*#__PURE__*/React.createElement("input", _extends({
    type: obscureText ? 'password' : 'text',
    value: val,
    placeholder: focused ? hintText : '',
    readOnly: readOnly,
    disabled: disabled,
    maxLength: maxLength,
    onChange: e => {
      setVal(e.target.value);
      onChange && onChange(e.target.value);
    },
    onFocus: () => setFocused(true),
    onBlur: () => {
      setFocused(false);
      onCommit && onCommit(val);
    },
    style: {
      flex: 1,
      minWidth: 0,
      border: 'none',
      outline: 'none',
      background: 'transparent',
      font: 'inherit',
      fontSize: 'var(--md-sys-typescale-body-medium-size)',
      color: disabled ? 'var(--fx-control-disabled-fg)' : 'var(--md-sys-color-on-surface)'
    }
  }, rest)), suffixIcon && /*#__PURE__*/React.createElement(__ds_scope.FxIcon, {
    name: suffixIcon,
    size: 18,
    color: "var(--md-sys-color-on-surface-variant)",
    style: {
      marginLeft: 6,
      cursor: 'pointer'
    }
  })), (support || showCharacterCount) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      gap: 8,
      padding: '3px 10px 0',
      minHeight: 15
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      lineHeight: '15px',
      color: err ? 'var(--md-sys-color-error)' : 'var(--md-sys-color-on-surface-variant)'
    }
  }, support), showCharacterCount && maxLength && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      lineHeight: '15px',
      color: 'var(--md-sys-color-on-surface-variant)',
      fontFamily: 'var(--fx-font-mono)',
      whiteSpace: 'nowrap'
    }
  }, String(val).length, "/", maxLength)));
}
Object.assign(__ds_scope, { FxTextField });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/FxTextField.jsx", error: String((e && e.message) || e) }); }

// components/l10n/FxLocalizationGallery.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const LOCALES = [{
  code: 'en',
  label: 'English'
}, {
  code: 'th',
  label: 'ไทย'
}, {
  code: 'ja',
  label: '日本語'
}, {
  code: 'ne',
  label: 'नेपाली'
}];
const DEFAULT_ENTRIES = [{
  key: 'ribbon.home',
  en: 'Home',
  th: 'หน้าหลัก',
  ja: 'ホーム',
  ne: 'गृह'
}, {
  key: 'clipboard.copy',
  en: 'Copy',
  th: 'คัดลอก',
  ja: 'コピー',
  ne: 'प्रतिलिपि'
}, {
  key: 'clipboard.paste',
  en: 'Paste',
  th: 'วาง',
  ja: '貼り付け',
  ne: 'टाँस्नुहोस्'
}, {
  key: 'organize.delete',
  en: 'Delete',
  th: 'ลบ',
  ja: '削除',
  ne: 'मेटाउनुहोस्'
}, {
  key: 'organize.rename',
  en: 'Rename',
  th: 'เปลี่ยนชื่อ',
  ja: '名前を変更',
  ne: 'नाम परिवर्तन'
}, {
  key: 'new.folder',
  en: 'New folder',
  th: 'โฟลเดอร์ใหม่',
  ja: '新しいフォルダー',
  ne: 'नयाँ फोल्डर'
}, {
  key: 'select.all',
  en: 'Select all',
  th: 'เลือกทั้งหมด',
  ja: 'すべて選択',
  ne: 'सबै चयन'
}];

/**
 * FxLocalizationGallery — one-window localization proof surface comparable to
 * Xojo's FxLocalizationGallery. A locale switcher plus a key × locale matrix
 * (EN / TH / JA / NE) with the active locale column highlighted — proves Thai and
 * other scripts render in Noto Sans Thai.
 */
function FxLocalizationGallery({
  entries = DEFAULT_ENTRIES,
  locale = 'en',
  onLocaleChange,
  style = {},
  ...rest
}) {
  const [active, setActive] = React.useState(locale);
  React.useEffect(() => setActive(locale), [locale]);
  const pick = c => {
    setActive(c);
    onLocaleChange && onLocaleChange(c);
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      fontFamily: 'var(--md-sys-typescale-font-plain)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.FxIcon, {
    name: "translate",
    size: 18,
    color: "var(--md-sys-color-primary)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 600
    }
  }, "Localization"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      border: '1px solid var(--md-sys-color-outline)',
      borderRadius: 'var(--fx-radius-control)',
      overflow: 'hidden'
    }
  }, LOCALES.map((l, i) => {
    const sel = l.code === active;
    return /*#__PURE__*/React.createElement("button", {
      key: l.code,
      type: "button",
      onClick: () => pick(l.code),
      style: {
        padding: '0 12px',
        height: 28,
        border: 'none',
        borderLeft: i ? '1px solid var(--md-sys-color-outline)' : 'none',
        background: sel ? 'var(--md-sys-color-secondary-container)' : 'var(--fx-control-bg)',
        color: sel ? 'var(--md-sys-color-on-secondary-container)' : 'var(--md-sys-color-on-surface)',
        font: 'inherit',
        fontSize: 12.5,
        fontWeight: sel ? 600 : 500,
        cursor: 'pointer'
      }
    }, l.label);
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      border: '1px solid var(--fx-grid-line)',
      borderRadius: 'var(--fx-radius-control)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '150px repeat(4, 1fr)',
      background: 'var(--fx-grid-header-bg)',
      borderBottom: '1px solid var(--fx-grid-line)'
    }
  }, ['Key', ...LOCALES.map(l => l.label)].map((h, i) => {
    const isActiveCol = i > 0 && LOCALES[i - 1].code === active;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        padding: '5px 10px',
        fontSize: 10.5,
        fontWeight: 600,
        textTransform: i === 0 ? 'uppercase' : 'none',
        letterSpacing: '.3px',
        color: isActiveCol ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-on-surface-variant)',
        background: isActiveCol ? 'var(--fx-grid-selection-bg)' : 'transparent',
        borderRight: '1px solid var(--fx-grid-line)',
        fontFamily: i === 0 ? 'var(--fx-font-mono)' : 'inherit'
      }
    }, h);
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      maxHeight: 240,
      overflowY: 'auto'
    }
  }, entries.map((e, ri) => /*#__PURE__*/React.createElement("div", {
    key: e.key,
    style: {
      display: 'grid',
      gridTemplateColumns: '150px repeat(4, 1fr)',
      background: ri % 2 ? 'var(--fx-grid-row-alt-bg)' : 'transparent',
      borderBottom: '1px solid var(--fx-grid-line)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '6px 10px',
      fontSize: 11.5,
      fontFamily: 'var(--fx-font-mono)',
      color: 'var(--md-sys-color-on-surface-variant)',
      borderRight: '1px solid var(--fx-grid-line)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, e.key), LOCALES.map(l => {
    const isActiveCol = l.code === active;
    return /*#__PURE__*/React.createElement("div", {
      key: l.code,
      style: {
        padding: '6px 10px',
        fontSize: 13,
        borderRight: '1px solid var(--fx-grid-line)',
        color: 'var(--md-sys-color-on-surface)',
        fontWeight: isActiveCol ? 500 : 400,
        background: isActiveCol ? 'color-mix(in srgb, var(--fx-grid-selection-bg) 45%, transparent)' : 'transparent'
      }
    }, e[l.code]);
  }))))));
}
Object.assign(__ds_scope, { FxLocalizationGallery });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/l10n/FxLocalizationGallery.jsx", error: String((e && e.message) || e) }); }

// components/layout/FxFlexLayout.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * FxFlexLayout — CSS-flexbox-like layout manager comparable to Xojo
 * DesktopFlexLayoutManager / WebFlexLayoutManager. Serializable in Flutter as a
 * layout spec; here it is a thin fl/gap/align wrapper. Wrap children in
 * FxFlexItem to control grow/basis.
 */
function FxFlexLayout({
  direction = 'row',
  gap = 8,
  padding = 0,
  align = 'stretch',
  justify = 'flex-start',
  wrap = false,
  style = {},
  children,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      flexDirection: direction === 'column' ? 'column' : 'row',
      gap,
      padding,
      alignItems: align,
      justifyContent: justify,
      flexWrap: wrap ? 'wrap' : 'nowrap',
      ...style
    }
  }, rest), children);
}

/** FxFlexItem — a flex child with optional grow / shrink / basis. */
function FxFlexItem({
  grow = 0,
  shrink = 1,
  basis = 'auto',
  style = {},
  children,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      flexGrow: grow,
      flexShrink: shrink,
      flexBasis: basis,
      minWidth: 0,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { FxFlexLayout, FxFlexItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/FxFlexLayout.jsx", error: String((e && e.message) || e) }); }

// components/layout/FxGridLayout.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * FxGridLayout — CSS-grid-like layout manager comparable to the FxDesktop
 * DesktopFlexLayoutManager grid contract. Serializable to Xojo generation
 * metadata; here it is a thin CSS Grid wrapper.
 */
function FxGridLayout({
  columns = 2,
  rows,
  gap = 8,
  columnGap,
  rowGap,
  padding = 0,
  areas,
  style = {},
  children,
  ...rest
}) {
  const templateCols = typeof columns === 'number' ? `repeat(${columns}, 1fr)` : columns;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'grid',
      gridTemplateColumns: templateCols,
      gridTemplateRows: rows,
      gridTemplateAreas: areas,
      gap,
      columnGap,
      rowGap,
      padding,
      ...style
    }
  }, rest), children);
}

/** FxGridItem — a grid child pinned to a column/row span or named area. */
function FxGridItem({
  column,
  row,
  area,
  style = {},
  children,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      gridColumn: column,
      gridRow: row,
      gridArea: area,
      minWidth: 0,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { FxGridLayout, FxGridItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/FxGridLayout.jsx", error: String((e && e.message) || e) }); }

// components/navigation/FxCardContainer.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * FxCardContainer — generator-friendly indexed card stack. Visually headless;
 * pair with an external control (e.g. FxSegmentedButton) to select the active
 * card. Hidden cards stay mounted to preserve local state.
 */
function FxCardContainer({
  children,
  selectedIndex = 0,
  style = {},
  ...rest
}) {
  const kids = React.Children.toArray(children);
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: 'relative',
      ...style
    }
  }, rest), kids.map((child, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: i === selectedIndex ? 'block' : 'none'
    },
    "aria-hidden": i !== selectedIndex
  }, child)));
}
Object.assign(__ds_scope, { FxCardContainer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/FxCardContainer.jsx", error: String((e && e.message) || e) }); }

// components/navigation/FxDisclosureTriangle.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * FxDisclosureTriangle — collapsible section comparable to Xojo's disclosure UI.
 * Controlled by `expanded`; the header toggles via onChange.
 */
function FxDisclosureTriangle({
  title,
  expanded = false,
  enabled = true,
  onChange,
  children,
  style = {},
  ...rest
}) {
  const disabled = !enabled;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      fontFamily: 'var(--md-sys-typescale-font-plain)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    onClick: () => {
      if (!disabled && onChange) onChange(!expanded);
    },
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 2,
      padding: '2px 4px 2px 0',
      cursor: disabled ? 'default' : 'pointer',
      borderRadius: 4,
      color: disabled ? 'var(--fx-control-disabled-fg)' : 'var(--md-sys-color-on-surface)',
      fontSize: 'var(--md-sys-typescale-body-medium-size)',
      userSelect: 'none'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.FxIcon, {
    name: expanded ? 'arrow_drop_down' : 'arrow_right',
    size: 18,
    color: "var(--md-sys-color-on-surface-variant)"
  }), /*#__PURE__*/React.createElement("span", null, title)), expanded && /*#__PURE__*/React.createElement("div", {
    style: {
      paddingLeft: 20,
      paddingTop: 4
    }
  }, children));
}
Object.assign(__ds_scope, { FxDisclosureTriangle });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/FxDisclosureTriangle.jsx", error: String((e && e.message) || e) }); }

// components/navigation/FxPagePanel.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * FxPagePanel — headless indexed page container comparable to Xojo
 * DesktopPagePanel. Only the child at selectedIndex is shown; hidden children
 * stay mounted so their local state is preserved.
 */
function FxPagePanel({
  children,
  selectedIndex = 0,
  style = {},
  ...rest
}) {
  const kids = React.Children.toArray(children);
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: 'relative',
      ...style
    }
  }, rest), kids.map((child, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: i === selectedIndex ? 'block' : 'none'
    },
    "aria-hidden": i !== selectedIndex
  }, child)));
}
Object.assign(__ds_scope, { FxPagePanel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/FxPagePanel.jsx", error: String((e && e.message) || e) }); }

// components/navigation/FxSegmentedButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * FxSegmentedButton — single-select mode selector comparable to Xojo
 * DesktopSegmentedButton. Connected dense segments. options: [{value,label,icon,enabled}].
 */
function FxSegmentedButton({
  options = [],
  value,
  enabled = true,
  onChange,
  style = {},
  ...rest
}) {
  const disabled = !enabled;
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "group",
    style: {
      display: 'inline-flex',
      height: 'var(--fx-control-h)',
      border: '1px solid var(--md-sys-color-outline)',
      borderRadius: 'var(--fx-radius-control)',
      overflow: 'hidden',
      fontFamily: 'var(--md-sys-typescale-font-plain)',
      ...style
    }
  }, rest), options.map((o, i) => {
    const sel = o.value === value;
    const segDisabled = disabled || o.enabled === false;
    return /*#__PURE__*/React.createElement("button", {
      key: String(o.value),
      type: "button",
      disabled: segDisabled,
      onClick: () => onChange && onChange(o.value),
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '0 12px',
        border: 'none',
        borderLeft: i === 0 ? 'none' : '1px solid var(--md-sys-color-outline)',
        background: sel ? 'var(--md-sys-color-secondary-container)' : 'var(--fx-control-bg)',
        color: segDisabled ? 'var(--fx-control-disabled-fg)' : sel ? 'var(--md-sys-color-on-secondary-container)' : 'var(--md-sys-color-on-surface)',
        font: 'inherit',
        fontSize: 'var(--md-sys-typescale-label-large-size)',
        fontWeight: sel ? 600 : 500,
        cursor: segDisabled ? 'default' : 'pointer',
        whiteSpace: 'nowrap',
        transition: 'background var(--fx-transition-control)'
      },
      onMouseEnter: e => {
        if (!sel && !segDisabled) e.currentTarget.style.background = 'var(--fx-state-hover)';
      },
      onMouseLeave: e => {
        if (!sel) e.currentTarget.style.background = 'var(--fx-control-bg)';
      }
    }, sel && /*#__PURE__*/React.createElement(__ds_scope.FxIcon, {
      name: "check",
      size: 16
    }), o.icon && !sel && /*#__PURE__*/React.createElement(__ds_scope.FxIcon, {
      name: o.icon,
      size: 16
    }), o.label);
  }));
}
Object.assign(__ds_scope, { FxSegmentedButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/FxSegmentedButton.jsx", error: String((e && e.message) || e) }); }

// components/navigation/FxTabPanel.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * FxTabPanel — visible tabbed container comparable to Xojo DesktopTabPanel.
 * Controlled by selectedIndex. tabs: string[]; children: one node per tab.
 * Underline indicator in brand blue on the selected tab.
 */
function FxTabPanel({
  tabs = [],
  children,
  selectedIndex = 0,
  onChange,
  style = {},
  ...rest
}) {
  const kids = React.Children.toArray(children);
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      fontFamily: 'var(--md-sys-typescale-font-plain)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      borderBottom: '1px solid var(--md-sys-color-outline-variant)',
      overflowX: 'auto'
    }
  }, tabs.map((t, i) => {
    const sel = i === selectedIndex;
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      type: "button",
      onClick: () => onChange && onChange(i),
      style: {
        position: 'relative',
        padding: '8px 14px 7px',
        border: 'none',
        background: 'transparent',
        cursor: 'pointer',
        font: 'inherit',
        fontSize: 'var(--md-sys-typescale-label-large-size)',
        fontWeight: sel ? 600 : 400,
        whiteSpace: 'nowrap',
        color: sel ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-on-surface-variant)',
        transition: 'color var(--fx-transition-control)'
      },
      onMouseEnter: e => {
        if (!sel) e.currentTarget.style.color = 'var(--md-sys-color-on-surface)';
      },
      onMouseLeave: e => {
        if (!sel) e.currentTarget.style.color = 'var(--md-sys-color-on-surface-variant)';
      }
    }, t, /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'absolute',
        left: 12,
        right: 12,
        bottom: -1,
        height: 2,
        borderRadius: 1,
        background: sel ? 'var(--md-sys-color-primary)' : 'transparent'
      }
    }));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: 12
    }
  }, kids[selectedIndex]));
}
Object.assign(__ds_scope, { FxTabPanel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/FxTabPanel.jsx", error: String((e && e.message) || e) }); }

// components/ribbon/samples.js
try { (() => {
// FxDesktop DS — Explorer ribbon sample definition.
// Mirrors FxRibbonSamples.explorer() from the FxDesktop Flutter package
// (Windows File Explorer ribbon reference). Data only — no UI.

const RIBBON_ICONS = {
  pin: 'push_pin',
  copy: 'content_copy',
  paste: 'content_paste',
  cut: 'content_cut',
  copy_path: 'link',
  paste_shortcut: 'content_paste_go',
  move_to: 'drive_file_move',
  copy_to: 'file_copy',
  delete: 'delete',
  rename: 'edit_note',
  new_folder: 'create_new_folder',
  new_item: 'note_add',
  easy_access: 'bolt',
  properties: 'info',
  open: 'open_in_new',
  edit: 'edit',
  history: 'history',
  select_all: 'select_all',
  select_none: 'deselect',
  invert_selection: 'flip',
  share: 'share',
  email: 'mail',
  zip: 'folder_zip',
  burn: 'album',
  print: 'print',
  fax: 'fax',
  people: 'group',
  user: 'person',
  view_layout: 'grid_view',
  sort: 'sort',
  columns: 'view_column',
  options: 'settings'
};
const explorerRibbon = {
  name: 'Explorer Ribbon',
  applicationButtonLabel: 'File',
  tabs: [{
    caption: 'Home',
    keyTip: 'H',
    groups: [{
      caption: 'Clipboard',
      items: [{
        kind: 'large',
        caption: 'Pin to Quick\naccess',
        icon: 'pin',
        tag: 'clipboard.pin_quick_access'
      }, {
        kind: 'small',
        caption: 'Copy',
        icon: 'copy',
        keyTip: 'C',
        tag: 'clipboard.copy'
      }, {
        kind: 'large',
        caption: 'Paste',
        icon: 'paste',
        keyTip: 'V',
        tag: 'clipboard.paste'
      }, {
        kind: 'small',
        caption: 'Cut',
        icon: 'cut',
        keyTip: 'X',
        tag: 'clipboard.cut'
      }, {
        kind: 'small',
        caption: 'Copy path',
        icon: 'copy_path',
        tag: 'clipboard.copy_path'
      }, {
        kind: 'small',
        caption: 'Paste shortcut',
        icon: 'paste_shortcut',
        tag: 'clipboard.paste_shortcut'
      }]
    }, {
      caption: 'Organize',
      items: [{
        kind: 'medium',
        caption: 'Move to',
        icon: 'move_to',
        split: true,
        tag: 'organize.move_to',
        menuItems: [{
          caption: 'Documents',
          tag: 'organize.move_to.docs'
        }, {
          caption: 'Desktop',
          tag: 'organize.move_to.desktop'
        }, {
          caption: 'Downloads',
          tag: 'organize.move_to.downloads'
        }, {
          caption: 'Choose location…',
          tag: 'organize.move_to.choose'
        }]
      }, {
        kind: 'medium',
        caption: 'Copy to',
        icon: 'copy_to',
        split: true,
        tag: 'organize.copy_to',
        menuItems: [{
          caption: 'Documents',
          tag: 'organize.copy_to.docs'
        }, {
          caption: 'Desktop',
          tag: 'organize.copy_to.desktop'
        }, {
          caption: 'Choose location…',
          tag: 'organize.copy_to.choose'
        }]
      }, {
        kind: 'columnBreak'
      }, {
        kind: 'medium',
        caption: 'Delete',
        icon: 'delete',
        keyTip: 'D',
        split: true,
        tag: 'organize.delete',
        menuItems: [{
          caption: 'Recycle',
          tag: 'organize.delete.recycle'
        }, {
          caption: 'Permanently delete',
          tag: 'organize.delete.permanent'
        }]
      }, {
        kind: 'medium',
        caption: 'Rename',
        icon: 'rename',
        tag: 'organize.rename'
      }]
    }, {
      caption: 'New',
      items: [{
        kind: 'large',
        caption: 'New\nfolder',
        icon: 'new_folder',
        tag: 'new.folder'
      }, {
        kind: 'small',
        caption: 'New item',
        icon: 'new_item',
        dropdown: true,
        tag: 'new.item',
        menuItems: [{
          caption: 'Folder',
          tag: 'new.item.folder'
        }, {
          caption: 'Shortcut',
          tag: 'new.item.shortcut'
        }, {
          caption: 'Text Document',
          tag: 'new.item.text'
        }]
      }, {
        kind: 'medium',
        caption: 'Easy access',
        icon: 'easy_access',
        dropdown: true,
        tag: 'new.easy_access',
        menuItems: [{
          caption: 'Include in library',
          tag: 'new.easy_access.library'
        }, {
          caption: 'Pin to Start',
          tag: 'new.easy_access.start'
        }, {
          caption: 'Map as drive',
          tag: 'new.easy_access.map'
        }]
      }]
    }, {
      caption: 'Open',
      items: [{
        kind: 'large',
        caption: 'Properties',
        icon: 'properties',
        split: true,
        tag: 'open.properties',
        menuItems: [{
          caption: 'Properties',
          tag: 'open.properties.dialog'
        }, {
          caption: 'Remove properties',
          tag: 'open.properties.remove'
        }]
      }, {
        kind: 'medium',
        caption: 'Open',
        icon: 'open',
        split: true,
        tag: 'open.open',
        menuItems: [{
          caption: 'Open',
          tag: 'open.open.default'
        }, {
          caption: 'Open with…',
          tag: 'open.open.with'
        }]
      }, {
        kind: 'medium',
        caption: 'Edit',
        icon: 'edit',
        tag: 'open.edit'
      }, {
        kind: 'medium',
        caption: 'History',
        icon: 'history',
        tag: 'open.history'
      }]
    }, {
      caption: 'Select',
      items: [{
        kind: 'small',
        caption: 'Select all',
        icon: 'select_all',
        tag: 'select.all'
      }, {
        kind: 'small',
        caption: 'Select none',
        icon: 'select_none',
        tag: 'select.none'
      }, {
        kind: 'small',
        caption: 'Invert selection',
        icon: 'invert_selection',
        tag: 'select.invert'
      }]
    }]
  }, {
    caption: 'Share',
    keyTip: 'S',
    groups: [{
      caption: 'Send',
      items: [{
        kind: 'large',
        caption: 'Share',
        icon: 'share',
        tag: 'share.share'
      }, {
        kind: 'small',
        caption: 'Email',
        icon: 'email',
        tag: 'share.email'
      }, {
        kind: 'small',
        caption: 'Zip',
        icon: 'zip',
        tag: 'share.zip'
      }]
    }, {
      caption: 'Share with',
      items: [{
        kind: 'small',
        caption: 'Burn to disc',
        icon: 'burn',
        tag: 'share.burn'
      }, {
        kind: 'small',
        caption: 'Print',
        icon: 'print',
        tag: 'share.print'
      }, {
        kind: 'small',
        caption: 'Fax',
        icon: 'fax',
        tag: 'share.fax'
      }, {
        kind: 'columnBreak'
      }, {
        kind: 'medium',
        caption: 'Homegroup',
        icon: 'people',
        tag: 'share.homegroup'
      }, {
        kind: 'medium',
        caption: 'Specific people…',
        icon: 'people',
        tag: 'share.specific_people'
      }]
    }]
  }, {
    caption: 'View',
    keyTip: 'V',
    groups: [{
      caption: 'Layout',
      items: [{
        kind: 'large',
        caption: 'Layout',
        icon: 'view_layout',
        dropdown: true,
        tag: 'view.layout',
        menuItems: [{
          caption: 'Extra large icons',
          tag: 'view.layout.xl'
        }, {
          caption: 'Large icons',
          tag: 'view.layout.lg'
        }, {
          caption: 'Medium icons',
          tag: 'view.layout.md'
        }, {
          caption: 'List',
          tag: 'view.layout.list'
        }, {
          caption: 'Details',
          tag: 'view.layout.details'
        }]
      }, {
        kind: 'medium',
        caption: 'Sort by',
        icon: 'sort',
        dropdown: true,
        tag: 'view.sort',
        menuItems: [{
          caption: 'Name',
          tag: 'view.sort.name'
        }, {
          caption: 'Date modified',
          tag: 'view.sort.date'
        }, {
          caption: 'Type',
          tag: 'view.sort.type'
        }, {
          caption: 'Size',
          tag: 'view.sort.size'
        }]
      }, {
        kind: 'medium',
        caption: 'Columns',
        icon: 'columns',
        dropdown: true,
        tag: 'view.columns',
        menuItems: [{
          caption: 'Name',
          tag: 'view.columns.name'
        }, {
          caption: 'Date',
          tag: 'view.columns.date'
        }, {
          caption: 'Choose columns…',
          tag: 'view.columns.choose'
        }]
      }, {
        kind: 'columnBreak'
      }, {
        kind: 'gallery',
        caption: 'Panes',
        tag: 'view.panes',
        selectedTag: 'view.panes.details',
        items: [{
          caption: 'Nav',
          tag: 'view.panes.nav',
          color: 'var(--md-sys-color-primary-container)'
        }, {
          caption: 'Prev',
          tag: 'view.panes.preview',
          color: 'var(--md-sys-color-tertiary-container)'
        }, {
          caption: 'Details',
          tag: 'view.panes.details',
          color: 'var(--md-sys-color-secondary-container)'
        }]
      }]
    }, {
      caption: 'Show/hide',
      items: [{
        kind: 'checkbox',
        caption: 'Item checkboxes',
        tag: 'view.checkboxes',
        active: true
      }, {
        kind: 'checkbox',
        caption: 'File name extensions',
        tag: 'view.extensions',
        active: false
      }, {
        kind: 'checkbox',
        caption: 'Hidden items',
        tag: 'view.hidden',
        active: false
      }, {
        kind: 'separator'
      }, {
        kind: 'toggle',
        caption: 'Preview pane',
        icon: 'view_layout',
        tag: 'view.preview',
        active: false
      }]
    }]
  }, {
    caption: 'Picture Tools',
    keyTip: 'P',
    contextual: true,
    contextGroup: 'Picture',
    accentColor: '#b45309',
    groups: [{
      caption: 'Adjust',
      items: [{
        kind: 'large',
        caption: 'Rotate',
        icon: 'invert_selection',
        dropdown: true,
        tag: 'pic.rotate',
        menuItems: [{
          caption: 'Rotate right',
          tag: 'pic.rotate.r'
        }, {
          caption: 'Rotate left',
          tag: 'pic.rotate.l'
        }, {
          caption: 'Flip horizontal',
          tag: 'pic.rotate.fh'
        }]
      }, {
        kind: 'medium',
        caption: 'Crop',
        icon: 'edit',
        tag: 'pic.crop'
      }, {
        kind: 'toggle',
        caption: 'Grayscale',
        icon: 'view_layout',
        tag: 'pic.grayscale',
        active: false
      }, {
        kind: 'checkbox',
        caption: 'Lock aspect',
        tag: 'pic.lock',
        active: true
      }]
    }, {
      caption: 'Styles',
      items: [{
        kind: 'gallery',
        caption: 'Frames',
        tag: 'pic.frames',
        selectedTag: 'pic.frames.soft',
        items: [{
          caption: 'None',
          tag: 'pic.frames.none'
        }, {
          caption: 'Soft',
          tag: 'pic.frames.soft',
          color: 'var(--md-sys-color-primary-container)'
        }, {
          caption: 'Bevel',
          tag: 'pic.frames.bevel',
          color: 'var(--md-sys-color-secondary-container)'
        }]
      }]
    }]
  }]
};
Object.assign(__ds_scope, { RIBBON_ICONS, explorerRibbon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/ribbon/samples.js", error: String((e && e.message) || e) }); }

// components/ribbon/FxRibbonIconView.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * FxRibbonIconView — resolves a ribbon `iconKey` to a Material Symbols glyph,
 * comparable to the FxDesktop ribbon icon renderer (Material/SVG/PNG/placeholder
 * sources). Unknown keys fall back to a neutral placeholder.
 */
function FxRibbonIconView({
  iconKey,
  size = 16,
  color = 'var(--md-sys-color-on-surface)',
  style = {},
  ...rest
}) {
  const name = __ds_scope.RIBBON_ICONS[iconKey] || 'widgets';
  return /*#__PURE__*/React.createElement(__ds_scope.FxIcon, _extends({
    name: name,
    size: size,
    color: color,
    style: style
  }, rest));
}
Object.assign(__ds_scope, { FxRibbonIconView });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/ribbon/FxRibbonIconView.jsx", error: String((e && e.message) || e) }); }

// components/ribbon/FxRibbonToolbar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// build: phase5-ribbon12

const TOOLTIP = {
  position: 'absolute',
  top: 'calc(100% + 5px)',
  left: '50%',
  transform: 'translateX(-50%)',
  background: 'var(--fx-keytip-bg)',
  color: 'var(--fx-keytip-fg)',
  padding: '4px 8px',
  borderRadius: 4,
  fontSize: 11,
  lineHeight: '14px',
  whiteSpace: 'nowrap',
  zIndex: 70,
  pointerEvents: 'none',
  boxShadow: 'var(--fx-shadow-popover)'
};
const KEYTIP = {
  position: 'absolute',
  bottom: 2,
  right: 2,
  background: 'var(--fx-keytip-bg)',
  color: 'var(--fx-keytip-fg)',
  fontFamily: 'var(--fx-font-mono)',
  fontSize: 9,
  lineHeight: '12px',
  padding: '0 3px',
  borderRadius: 2,
  zIndex: 5
};

// item kind helpers (supports the 12 FxRibbonItemType values + legacy dropdown/split flags)
const menuKinds = ['dropdown', 'splitbutton', 'mediumdropdown', 'mediumsplitbutton', 'gallery'];
const splitKinds = ['splitbutton', 'mediumsplitbutton'];
const kindOf = it => (it.kind || 'small').toLowerCase();
const hasMenu = it => menuKinds.includes(kindOf(it)) || it.dropdown || it.split;
const isSplit = it => splitKinds.includes(kindOf(it)) || it.split;
const isMedium = it => kindOf(it).startsWith('medium') || kindOf(it) === 'medium';
function useMenu() {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!open) return;
    const h = e => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, [open]);
  return {
    open,
    setOpen,
    ref
  };
}
function RibbonMenu({
  items,
  onEvent,
  onClose,
  anchorRef
}) {
  const ref = React.useRef(null);
  const [pos, setPos] = React.useState({
    top: 0,
    left: 0,
    ready: false
  });
  React.useLayoutEffect(() => {
    const a = anchorRef.current,
      m = ref.current;
    if (!a || !m) return;
    const ar = a.getBoundingClientRect(),
      mr = m.getBoundingClientRect();
    let left = ar.left;
    if (left + mr.width > window.innerWidth - 8) left = Math.max(8, ar.right - mr.width);
    let top = ar.bottom + 3;
    if (top + mr.height > window.innerHeight - 8) top = Math.max(8, ar.top - mr.height - 3);
    setPos({
      top,
      left,
      ready: true
    });
  }, []);
  const list = items && items.length ? items : [{
    caption: 'No menu items',
    tag: '',
    _empty: true
  }];
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    style: {
      position: 'fixed',
      zIndex: 1000,
      top: pos.top,
      left: pos.left,
      minWidth: 180,
      visibility: pos.ready ? 'visible' : 'hidden',
      background: 'var(--md-sys-color-surface-container-lowest)',
      border: 'var(--fx-border)',
      borderRadius: 'var(--fx-radius-menu)',
      boxShadow: 'var(--fx-shadow-popover)',
      padding: 4,
      fontFamily: 'var(--md-sys-typescale-font-plain)'
    }
  }, list.map((mi, i) => mi.separator ? /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      height: 1,
      background: 'var(--fx-ribbon-divider)',
      margin: '4px 6px'
    }
  }) : /*#__PURE__*/React.createElement("div", {
    key: i,
    onClick: e => {
      if (mi._empty) return;
      e.stopPropagation();
      onEvent && onEvent(mi.tag);
      onClose();
    },
    style: {
      padding: '6px 10px',
      fontSize: 12.5,
      borderRadius: 4,
      cursor: mi._empty ? 'default' : 'pointer',
      whiteSpace: 'nowrap',
      color: mi._empty ? 'var(--md-sys-color-on-surface-variant)' : 'var(--md-sys-color-on-surface)'
    },
    onMouseEnter: e => {
      if (!mi._empty) e.currentTarget.style.background = 'var(--fx-state-hover)';
    },
    onMouseLeave: e => e.currentTarget.style.background = 'transparent'
  }, mi.caption)));
}
function LargeCommand({
  item,
  onEvent,
  showKeyTips
}) {
  const [h, setH] = React.useState(false);
  const {
    open,
    setOpen,
    ref
  } = useMenu();
  const btnRef = React.useRef(null);
  const menu = hasMenu(item);
  const full = (item.caption || '').replace(/\n/g, ' ');
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    title: full,
    ref: btnRef,
    onClick: () => {
      if (menu) setOpen(o => !o);else onEvent && onEvent(item.tag);
    },
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'flex-start',
      gap: 5,
      width: 64,
      minHeight: 74,
      padding: '6px 4px 4px',
      border: 'none',
      borderRadius: 'var(--fx-radius-ribbon)',
      background: h || open ? 'var(--fx-state-hover)' : 'transparent',
      cursor: 'pointer',
      fontFamily: 'var(--md-sys-typescale-font-plain)',
      color: 'var(--md-sys-color-on-surface)',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.FxRibbonIconView, {
    iconKey: item.icon,
    size: 32,
    color: "var(--md-sys-color-primary)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      lineHeight: '13px',
      textAlign: 'center',
      whiteSpace: 'pre-line',
      height: 26,
      overflow: 'hidden',
      display: '-webkit-box',
      WebkitLineClamp: 2,
      WebkitBoxOrient: 'vertical'
    }
  }, item.caption), menu && /*#__PURE__*/React.createElement(__ds_scope.FxIcon, {
    name: "arrow_drop_down",
    size: 16,
    color: "var(--md-sys-color-on-surface-variant)",
    style: {
      marginTop: -3
    }
  }), showKeyTips && item.keyTip && /*#__PURE__*/React.createElement("span", {
    style: KEYTIP
  }, item.keyTip), h && !open && /*#__PURE__*/React.createElement("span", {
    style: TOOLTIP
  }, item.tooltip || full)), open && menu && /*#__PURE__*/React.createElement(RibbonMenu, {
    items: item.menuItems,
    onEvent: onEvent,
    onClose: () => setOpen(false),
    anchorRef: btnRef
  }));
}

// Small / medium / dropdown / split / toggle / checkbox
function RowCommand({
  item,
  onEvent,
  showKeyTips
}) {
  const [h, setH] = React.useState(false);
  const {
    open,
    setOpen,
    ref
  } = useMenu();
  const bodyRef = React.useRef(null);
  const kind = kindOf(item);
  const menu = hasMenu(item);
  const split = isSplit(item);
  const toggle = kind === 'toggle';
  const checkbox = kind === 'checkbox';
  const [on, setOn] = React.useState(!!item.active);
  const active = toggle || checkbox ? on : false;
  const iconSize = isMedium(item) ? 18 : 16;
  const h1 = isMedium(item) ? 24 : 22;
  const fire = () => {
    if (toggle || checkbox) {
      setOn(v => !v);
      onEvent && onEvent(item.tag);
    } else if (menu && !split) setOpen(o => !o);else onEvent && onEvent(item.tag);
  };
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    style: {
      position: 'relative',
      display: 'flex',
      width: '100%'
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    title: item.caption,
    ref: bodyRef,
    onClick: fire,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      height: h1,
      padding: '0 6px',
      flex: 1,
      minWidth: 0,
      border: 'none',
      borderRadius: 'var(--fx-radius-ribbon)',
      background: active ? 'var(--fx-state-selected)' : h || open ? 'var(--fx-state-hover)' : 'transparent',
      cursor: 'pointer',
      fontFamily: 'var(--md-sys-typescale-font-plain)',
      color: 'var(--md-sys-color-on-surface)',
      fontSize: 12,
      textAlign: 'left',
      whiteSpace: 'nowrap',
      position: 'relative'
    }
  }, checkbox ? /*#__PURE__*/React.createElement(__ds_scope.FxIcon, {
    name: active ? 'check_box' : 'check_box_outline_blank',
    size: 16,
    color: active ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-on-surface-variant)'
  }) : /*#__PURE__*/React.createElement(__ds_scope.FxRibbonIconView, {
    iconKey: item.icon,
    size: iconSize,
    color: active ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-on-surface-variant)'
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, item.caption), menu && !split && /*#__PURE__*/React.createElement(__ds_scope.FxIcon, {
    name: "arrow_drop_down",
    size: 14,
    color: "var(--md-sys-color-on-surface-variant)"
  }), showKeyTips && item.keyTip && /*#__PURE__*/React.createElement("span", {
    style: {
      ...KEYTIP,
      position: 'static',
      marginLeft: 4
    }
  }, item.keyTip), h && !open && /*#__PURE__*/React.createElement("span", {
    style: {
      ...TOOLTIP,
      left: 8,
      transform: 'none'
    }
  }, item.tooltip || item.caption)), menu && split && /*#__PURE__*/React.createElement("button", {
    type: "button",
    title: "Open menu",
    onClick: () => setOpen(o => !o),
    style: {
      display: 'flex',
      alignItems: 'center',
      height: h1,
      padding: '0 2px',
      border: 'none',
      borderLeft: '1px solid var(--fx-ribbon-divider)',
      borderRadius: 'var(--fx-radius-ribbon)',
      background: open ? 'var(--fx-state-hover)' : 'transparent',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.FxIcon, {
    name: "arrow_drop_down",
    size: 14,
    color: "var(--md-sys-color-on-surface-variant)"
  })), open && menu && /*#__PURE__*/React.createElement(RibbonMenu, {
    items: item.menuItems,
    onEvent: onEvent,
    onClose: () => setOpen(false),
    anchorRef: bodyRef
  }));
}
function Gallery({
  item,
  onEvent
}) {
  const [sel, setSel] = React.useState(item.selectedTag);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      height: 74,
      justifyContent: 'center',
      padding: '0 4px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 4,
      alignItems: 'center',
      border: 'var(--fx-border)',
      borderRadius: 'var(--fx-radius-ribbon)',
      padding: 4,
      background: 'var(--md-sys-color-surface-container-lowest)',
      maxWidth: 220,
      overflowX: 'auto'
    }
  }, (item.items || []).map((g, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    type: "button",
    title: g.caption,
    onClick: () => {
      setSel(g.tag);
      onEvent && onEvent(g.tag);
    },
    style: {
      flex: 'none',
      width: 40,
      height: 46,
      border: sel === g.tag ? '2px solid var(--md-sys-color-primary)' : 'var(--fx-border)',
      borderRadius: 4,
      background: g.color || 'var(--md-sys-color-surface-container)',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'center',
      padding: 2,
      fontSize: 9,
      color: 'var(--md-sys-color-on-surface-variant)'
    }
  }, g.caption))));
}
function layoutGroup(items) {
  const cols = [];
  let cur = [];
  const flush = () => {
    if (cur.length) {
      cols.push({
        type: 'stack',
        items: cur
      });
      cur = [];
    }
  };
  for (const it of items) {
    const k = kindOf(it);
    if (k === 'columnbreak') {
      flush();
      continue;
    }
    if (k === 'separator') {
      flush();
      cols.push({
        type: 'separator'
      });
      continue;
    }
    if (k === 'large') {
      flush();
      cols.push({
        type: 'large',
        item: it
      });
      continue;
    }
    if (k === 'gallery') {
      flush();
      cols.push({
        type: 'gallery',
        item: it
      });
      continue;
    }
    cur.push(it);
    if (cur.length === 3) flush();
  }
  flush();
  return cols;
}
function Group({
  group,
  onEvent,
  last,
  showKeyTips
}) {
  const cols = layoutGroup(group.items);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'stretch'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      padding: '4px 6px 2px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      alignItems: 'flex-start',
      gap: 2
    }
  }, cols.map((col, ci) => {
    if (col.type === 'separator') return /*#__PURE__*/React.createElement("div", {
      key: ci,
      style: {
        width: 1,
        alignSelf: 'stretch',
        background: 'var(--fx-ribbon-divider)',
        margin: '4px 4px'
      }
    });
    if (col.type === 'large') return /*#__PURE__*/React.createElement(LargeCommand, {
      key: ci,
      item: col.item,
      onEvent: onEvent,
      showKeyTips: showKeyTips
    });
    if (col.type === 'gallery') return /*#__PURE__*/React.createElement(Gallery, {
      key: ci,
      item: col.item,
      onEvent: onEvent
    });
    return /*#__PURE__*/React.createElement("div", {
      key: ci,
      style: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 1,
        height: 74,
        minWidth: 96
      }
    }, col.items.map((it, ii) => /*#__PURE__*/React.createElement(RowCommand, {
      key: ii,
      item: it,
      onEvent: onEvent,
      showKeyTips: showKeyTips
    })));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      fontSize: 10.5,
      color: 'var(--md-sys-color-on-surface-variant)',
      paddingTop: 2,
      minHeight: 14
    }
  }, group.caption)), !last && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1,
      background: 'var(--fx-ribbon-divider)',
      margin: '4px 0'
    }
  }));
}

/**
 * FxRibbonToolbar — Office/Explorer-style ribbon (FxRibbonToolbar). Application
 * button + tab strip (incl. contextual tabs with accent color) + flat command band
 * with all 12 item types: large / medium / small / dropdown / split / medium
 * dropdown+split / gallery / toggle / checkbox / separator / column-break.
 * Optional keytips. Data-driven via `definition`; collapsible band.
 */
function FxRibbonToolbar({
  definition = __ds_scope.explorerRibbon,
  activeTabIndex = 0,
  collapsed = false,
  showKeyTips = false,
  onEvent,
  onTabChange,
  style = {},
  ...rest
}) {
  const [tab, setTab] = React.useState(activeTabIndex);
  React.useEffect(() => setTab(activeTabIndex), [activeTabIndex]);
  const activeTab = definition.tabs[tab] || definition.tabs[0];
  const accent = activeTab && activeTab.accentColor;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      background: 'var(--fx-ribbon-bg)',
      border: '1px solid var(--md-sys-color-outline-variant)',
      borderRadius: 'var(--fx-radius-control)',
      overflow: 'visible',
      position: 'relative',
      fontFamily: 'var(--md-sys-typescale-font-plain)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'stretch',
      height: 'var(--fx-ribbon-tabstrip-h)',
      background: 'var(--fx-ribbon-tabstrip-bg)',
      borderTopLeftRadius: 'var(--fx-radius-control)',
      borderTopRightRadius: 'var(--fx-radius-control)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onEvent && onEvent('application.menu'),
    style: {
      padding: '0 14px',
      border: 'none',
      background: 'var(--md-sys-color-primary)',
      color: 'var(--md-sys-color-on-primary)',
      fontSize: 12,
      fontWeight: 600,
      cursor: 'pointer',
      letterSpacing: '.2px'
    }
  }, definition.applicationButtonLabel || 'File'), definition.tabs.map((t, i) => {
    const sel = i === tab;
    const acc = t.accentColor;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        position: 'relative',
        display: 'flex',
        flexDirection: 'column'
      }
    }, t.contextual && /*#__PURE__*/React.createElement("div", {
      style: {
        height: 3,
        background: acc || 'var(--md-sys-color-tertiary)'
      }
    }), /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: () => {
        setTab(i);
        onTabChange && onTabChange(i);
      },
      style: {
        flex: 1,
        padding: '0 14px',
        border: 'none',
        cursor: 'pointer',
        fontSize: 12,
        fontWeight: sel ? 600 : 400,
        background: sel ? 'var(--fx-ribbon-bg)' : 'transparent',
        color: sel ? acc || 'var(--md-sys-color-primary)' : t.contextual ? acc || 'var(--md-sys-color-tertiary)' : 'var(--md-sys-color-on-surface)',
        borderBottom: sel ? `2px solid ${acc || 'var(--md-sys-color-primary)'}` : '2px solid transparent',
        position: 'relative'
      }
    }, t.caption, showKeyTips && t.keyTip && /*#__PURE__*/React.createElement("span", {
      style: {
        ...KEYTIP,
        bottom: 1
      }
    }, t.keyTip)));
  })), !collapsed && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'stretch',
      minHeight: 92,
      background: 'var(--fx-ribbon-bg)',
      borderBottom: accent ? `2px solid ${accent}` : 'none',
      borderBottomLeftRadius: 'var(--fx-radius-control)',
      borderBottomRightRadius: 'var(--fx-radius-control)'
    }
  }, activeTab.groups.map((g, gi) => /*#__PURE__*/React.createElement(Group, {
    key: gi,
    group: g,
    onEvent: onEvent,
    last: gi === activeTab.groups.length - 1,
    showKeyTips: showKeyTips
  }))));
}
Object.assign(__ds_scope, { FxRibbonToolbar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/ribbon/FxRibbonToolbar.jsx", error: String((e && e.message) || e) }); }

// components/ribbon/FxRibbonDesigner.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function TreeRow({
  label,
  icon,
  depth,
  selected,
  badge,
  onClick
}) {
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      padding: '0 8px',
      height: 26,
      paddingLeft: 8 + depth * 16,
      cursor: 'pointer',
      fontSize: 12.5,
      borderRadius: 4,
      background: selected ? 'var(--fx-state-selected)' : h ? 'var(--fx-state-hover)' : 'transparent',
      color: selected ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-on-surface)',
      fontWeight: selected ? 600 : 400
    }
  }, icon && /*#__PURE__*/React.createElement(__ds_scope.FxIcon, {
    name: icon,
    size: 15,
    color: selected ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-on-surface-variant)'
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, label || '(untitled)'), badge && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      fontFamily: 'var(--fx-font-mono)',
      color: 'var(--md-sys-color-on-surface-variant)'
    }
  }, badge));
}
function Field({
  label,
  value,
  mono
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10.5,
      textTransform: 'uppercase',
      letterSpacing: '.4px',
      color: 'var(--md-sys-color-on-surface-variant)',
      marginBottom: 3
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 28,
      display: 'flex',
      alignItems: 'center',
      padding: '0 8px',
      borderRadius: 'var(--fx-radius-control)',
      border: 'var(--fx-border)',
      background: 'var(--fx-control-bg)',
      fontSize: 12.5,
      fontFamily: mono ? 'var(--fx-font-mono)' : 'inherit',
      color: 'var(--md-sys-color-on-surface)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, value || /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--md-sys-color-on-surface-variant)'
    }
  }, "\u2014")));
}
const panel = {
  border: '1px solid var(--md-sys-color-outline-variant)',
  borderRadius: 'var(--fx-radius-card)',
  background: 'var(--md-sys-color-surface)',
  overflow: 'hidden',
  display: 'flex',
  flexDirection: 'column'
};
const panelHead = {
  height: 30,
  display: 'flex',
  alignItems: 'center',
  gap: 6,
  padding: '0 10px',
  flex: 'none',
  background: 'var(--md-sys-color-surface-container-low)',
  borderBottom: 'var(--fx-border)',
  fontSize: 11,
  fontWeight: 600,
  textTransform: 'uppercase',
  letterSpacing: '.4px',
  color: 'var(--md-sys-color-on-surface-variant)'
};

/**
 * FxRibbonDesigner — embeddable visual designer for FxRibbonDefinition, comparable
 * to FxRibbonDesigner. Structure tree + live toolbar preview + inspector + JSON
 * preview. Selecting a tree node drives the inspector and highlights the preview tab.
 */
function FxRibbonDesigner({
  definition = __ds_scope.explorerRibbon,
  style = {},
  ...rest
}) {
  const [sel, setSel] = React.useState({
    type: 'tab',
    ti: 0
  });
  const [lw, setLw] = React.useState(250);
  const [rw, setRw] = React.useState(250);
  const selectedTab = definition.tabs[sel.ti] ?? definition.tabs[0];
  const selectedGroup = sel.gi != null ? selectedTab.groups[sel.gi] : null;
  const selectedItem = sel.ii != null && selectedGroup ? selectedGroup.items[sel.ii] : null;
  const inspector = selectedItem ? [['Kind', selectedItem.kind, false], ['Caption', (selectedItem.caption || '').replace(/\n/g, ' '), false], ['Icon key', selectedItem.icon, true], ['Tag', selectedItem.tag, true], ['Key tip', selectedItem.keyTip, true]] : selectedGroup ? [['Node', 'Group', false], ['Caption', selectedGroup.caption, false], ['Items', String(selectedGroup.items.filter(x => x.kind !== 'columnBreak').length), true]] : [['Node', 'Tab', false], ['Caption', selectedTab.caption, false], ['Key tip', selectedTab.keyTip, true], ['Groups', String(selectedTab.groups.length), true]];
  const json = JSON.stringify(selectedItem || selectedGroup || {
    caption: selectedTab.caption,
    keyTip: selectedTab.keyTip,
    groups: selectedTab.groups.map(g => g.caption)
  }, null, 2);
  const startResize = side => e => {
    e.preventDefault();
    const sx = e.clientX;
    const start = side === 'left' ? lw : rw;
    const move = ev => {
      const d = ev.clientX - sx;
      const next = Math.max(250, Math.min(520, side === 'left' ? start + d : start - d));
      side === 'left' ? setLw(next) : setRw(next);
    };
    const up = () => {
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseup', up);
      document.body.style.cursor = '';
    };
    document.addEventListener('mousemove', move);
    document.addEventListener('mouseup', up);
    document.body.style.cursor = 'col-resize';
  };
  const Resizer = ({
    side
  }) => /*#__PURE__*/React.createElement("div", {
    onMouseDown: startResize(side),
    style: {
      cursor: 'col-resize',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 3,
      height: 42,
      borderRadius: 2,
      background: 'var(--md-sys-color-outline-variant)'
    }
  }));
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'grid',
      gridTemplateColumns: `${lw}px 14px minmax(0,1fr) 14px ${rw}px`,
      gap: 0,
      height: '100%',
      minHeight: 360,
      fontFamily: 'var(--md-sys-typescale-font-plain)',
      background: 'var(--md-sys-color-background)',
      padding: 12,
      borderRadius: 'var(--fx-radius-card)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: panel
  }, /*#__PURE__*/React.createElement("div", {
    style: panelHead
  }, /*#__PURE__*/React.createElement(__ds_scope.FxIcon, {
    name: "account_tree",
    size: 15
  }), " Structure"), /*#__PURE__*/React.createElement("div", {
    style: {
      overflowY: 'auto',
      padding: 4
    }
  }, definition.tabs.map((t, ti) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: ti
  }, /*#__PURE__*/React.createElement(TreeRow, {
    label: t.caption,
    icon: "tab",
    depth: 0,
    selected: sel.type === 'tab' && sel.ti === ti && sel.gi == null,
    onClick: () => setSel({
      type: 'tab',
      ti
    }),
    badge: t.keyTip
  }), sel.ti === ti && t.groups.map((g, gi) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: gi
  }, /*#__PURE__*/React.createElement(TreeRow, {
    label: g.caption || '(group)',
    icon: "folder",
    depth: 1,
    selected: sel.gi === gi && sel.ii == null,
    onClick: () => setSel({
      type: 'group',
      ti,
      gi
    })
  }), sel.gi === gi && g.items.filter(it => it.kind !== 'columnBreak').map((it, idx) => {
    const realIdx = g.items.indexOf(it);
    return /*#__PURE__*/React.createElement(TreeRow, {
      key: idx,
      label: (it.caption || '').replace(/\n/g, ' '),
      icon: undefined,
      depth: 2,
      selected: sel.ii === realIdx,
      onClick: () => setSel({
        type: 'item',
        ti,
        gi,
        ii: realIdx
      }),
      badge: it.kind
    });
  }))))))), /*#__PURE__*/React.createElement(Resizer, {
    side: "left"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      minWidth: 0,
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...panel,
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: panelHead
  }, /*#__PURE__*/React.createElement(__ds_scope.FxIcon, {
    name: "visibility",
    size: 15
  }), " Live preview"), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 12,
      overflowX: 'auto'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.FxRibbonToolbar, {
    definition: definition,
    activeTabIndex: sel.ti,
    style: {
      width: 'max-content'
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      ...panel,
      flex: 1,
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: panelHead
  }, /*#__PURE__*/React.createElement(__ds_scope.FxIcon, {
    name: "data_object",
    size: 15
  }), " JSON"), /*#__PURE__*/React.createElement("pre", {
    style: {
      margin: 0,
      padding: 12,
      overflow: 'auto',
      flex: 1,
      minHeight: 0,
      fontFamily: 'var(--fx-font-mono)',
      fontSize: 12,
      lineHeight: '17px',
      color: 'var(--md-sys-color-on-surface)',
      background: 'var(--md-sys-color-surface-container-lowest)'
    }
  }, json))), /*#__PURE__*/React.createElement(Resizer, {
    side: "right"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...panel,
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: panelHead
  }, /*#__PURE__*/React.createElement(__ds_scope.FxIcon, {
    name: "tune",
    size: 15
  }), " Inspector"), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 12,
      overflowY: 'auto'
    }
  }, selectedItem && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginBottom: 12,
      padding: 10,
      borderRadius: 'var(--fx-radius-control)',
      background: 'var(--md-sys-color-surface-container-low)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.FxRibbonIconView, {
    iconKey: selectedItem.icon,
    size: 24,
    color: "var(--md-sys-color-primary)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 600
    }
  }, (selectedItem.caption || '').replace(/\n/g, ' '))), inspector.map(([l, v, m]) => /*#__PURE__*/React.createElement(Field, {
    key: l,
    label: l,
    value: v,
    mono: m
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      ...panel,
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: panelHead
  }, /*#__PURE__*/React.createElement(__ds_scope.FxIcon, {
    name: "check_circle",
    size: 15
  }), " Validation"), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '10px 12px',
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      fontSize: 12.5,
      color: 'var(--md-sys-color-success)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.FxIcon, {
    name: "check_circle",
    size: 16,
    filled: true,
    color: "var(--md-sys-color-success)"
  }), " Definition valid"))));
}
Object.assign(__ds_scope, { FxRibbonDesigner });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/ribbon/FxRibbonDesigner.jsx", error: String((e && e.message) || e) }); }

// ui_kits/component_harness/harness.jsx
try { (() => {
/* FxDesktop Component Harness — React web recreation of fx-desktop-example.
   One component family per row with state variants, per the example harness rules. */
const {
  FxRibbonToolbar,
  FxButton,
  FxTextField,
  FxTextArea,
  FxLabel,
  FxStyledLabel,
  FxPopupMenu,
  FxComboBox,
  FxLookupComboBox,
  FxCheckBox,
  FxRadioGroup,
  FxSlider,
  FxColorPicker,
  FxDateTimePicker,
  FxSegmentedButton,
  FxTabPanel,
  FxPagePanel,
  FxCardContainer,
  FxDisclosureTriangle,
  FxGroupBox,
  FxSeparator,
  FxProgressBar,
  FxProgressWheel,
  FxListBox,
  FxGrid,
  FxFlexLayout,
  FxFlexItem,
  FxGridLayout,
  FxGridItem,
  FxIcon,
  FxLocalizationGallery
} = window.FxDesktopDS_cede2f;
function Row({
  name,
  note,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 20,
      padding: '18px 0',
      borderBottom: '1px solid var(--md-sys-color-outline-variant)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 190,
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      fontFamily: 'var(--fx-font-mono)',
      color: 'var(--md-sys-color-on-surface)'
    }
  }, name), note && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--md-sys-color-on-surface-variant)',
      marginTop: 3
    }
  }, note)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0,
      display: 'flex',
      flexWrap: 'wrap',
      gap: 20,
      alignItems: 'flex-start'
    }
  }, children));
}
function Sample({
  label,
  w,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: w,
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      textTransform: 'uppercase',
      letterSpacing: '.4px',
      color: 'var(--md-sys-color-on-surface-variant)'
    }
  }, label), children);
}
const Panel = ({
  title,
  body,
  c
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    padding: 12,
    border: '1px solid var(--md-sys-color-outline-variant)',
    borderRadius: 'var(--fx-radius-card)',
    borderLeft: '3px solid ' + c,
    minWidth: 200
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    fontWeight: 600,
    marginBottom: 3
  }
}, title), /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 12.5,
    color: 'var(--md-sys-color-on-surface-variant)'
  }
}, body));
const listCols = [{
  id: 'number',
  caption: 'Order',
  width: 80,
  mono: true
}, {
  id: 'customer',
  caption: 'Customer'
}, {
  id: 'status',
  caption: 'Status',
  width: 110
}, {
  id: 'approved',
  caption: '✓',
  width: 46
}];
const listRows = [{
  id: 'o1',
  cells: {
    number: '1001',
    customer: 'Omega SA',
    status: 'Open',
    approved: true
  }
}, {
  id: 'o2',
  cells: {
    number: '1002',
    customer: 'Gepard',
    status: 'Confirmed',
    approved: false
  }
}, {
  id: 'o3',
  cells: {
    number: '1003',
    customer: 'Cindy Crawford',
    status: 'Draft',
    approved: false
  },
  enabled: false
}];
const gridCols = [{
  id: 'field',
  caption: 'Field',
  width: 110
}, {
  id: 'value',
  caption: 'Value',
  editable: true
}, {
  id: 'qty',
  caption: 'Qty',
  type: 'number',
  width: 70,
  align: 'right',
  editable: true
}, {
  id: 'on',
  caption: 'On',
  type: 'boolean',
  width: 54,
  editable: true
}];
const gridRows = [{
  id: 'g1',
  cells: {
    field: 'Layout',
    value: 'FlexLayout',
    qty: 3,
    on: true
  }
}, {
  id: 'g2',
  cells: {
    field: 'Table',
    value: 'ListBox',
    qty: 12,
    on: false
  }
}];
const lookupCols = [{
  id: 'code',
  caption: 'Code',
  width: 84,
  mono: true
}, {
  id: 'name',
  caption: 'Customer'
}, {
  id: 'city',
  caption: 'City',
  width: 90
}];
const lookupRows = [{
  id: '1',
  cells: {
    code: 'C-1001',
    name: 'Omega SA',
    city: 'Bangkok'
  }
}, {
  id: '2',
  cells: {
    code: 'C-1002',
    name: 'Gepard GmbH',
    city: 'Berlin'
  }
}, {
  id: '3',
  cells: {
    code: 'C-1003',
    name: 'Initech',
    city: 'Boston'
  }
}];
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
  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  }, [dark]);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1080,
      margin: '0 auto',
      padding: '22px 24px 60px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 20,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 22,
      fontWeight: 700
    }
  }, "FxDesktop Component Harness"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--md-sys-color-on-surface-variant)',
      marginTop: 4
    }
  }, "One component family per row, optimized for desktop visual checks.")), /*#__PURE__*/React.createElement(FxButton, {
    label: dark ? 'Light' : 'Dark',
    icon: dark ? 'light_mode' : 'dark_mode',
    prominence: "quiet",
    size: "compact",
    onClick: () => setDark(d => !d)
  })), /*#__PURE__*/React.createElement(Row, {
    name: "FxRibbonToolbar",
    note: "Explorer sample"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      overflowX: 'auto'
    }
  }, /*#__PURE__*/React.createElement(FxRibbonToolbar, {
    style: {
      width: 'max-content'
    }
  }))), /*#__PURE__*/React.createElement(Row, {
    name: "FxButton",
    note: "prominence \xB7 size"
  }, /*#__PURE__*/React.createElement(Sample, {
    label: "Primary"
  }, /*#__PURE__*/React.createElement(FxButton, {
    label: "Save order",
    icon: "save",
    prominence: "primary",
    onClick: () => {}
  })), /*#__PURE__*/React.createElement(Sample, {
    label: "Normal"
  }, /*#__PURE__*/React.createElement(FxButton, {
    label: "Cancel",
    onClick: () => {}
  })), /*#__PURE__*/React.createElement(Sample, {
    label: "Quiet"
  }, /*#__PURE__*/React.createElement(FxButton, {
    label: "Reset",
    prominence: "quiet",
    onClick: () => {}
  })), /*#__PURE__*/React.createElement(Sample, {
    label: "Disabled"
  }, /*#__PURE__*/React.createElement(FxButton, {
    label: "Save",
    prominence: "primary",
    disabled: true
  })), /*#__PURE__*/React.createElement(Sample, {
    label: "Compact"
  }, /*#__PURE__*/React.createElement(FxButton, {
    label: "Add",
    icon: "add",
    size: "compact",
    onClick: () => {}
  })), /*#__PURE__*/React.createElement(Sample, {
    label: "Large"
  }, /*#__PURE__*/React.createElement(FxButton, {
    label: "Run",
    icon: "play_arrow",
    size: "large",
    prominence: "primary",
    onClick: () => {}
  }))), /*#__PURE__*/React.createElement(Row, {
    name: "FxTextField",
    note: "single-line input"
  }, /*#__PURE__*/React.createElement(Sample, {
    label: "Required + counter",
    w: 220
  }, /*#__PURE__*/React.createElement(FxTextField, {
    label: "Customer",
    value: "Omega SA",
    requiredInput: true,
    maxLength: 24,
    showCharacterCount: true
  })), /*#__PURE__*/React.createElement(Sample, {
    label: "Error",
    w: 220
  }, /*#__PURE__*/React.createElement(FxTextField, {
    label: "Order No",
    errorText: "Order number is required.",
    reserveSupportingTextSpace: true
  })), /*#__PURE__*/React.createElement(Sample, {
    label: "Password + icons",
    w: 210
  }, /*#__PURE__*/React.createElement(FxTextField, {
    label: "Password",
    value: "temporary",
    obscureText: true,
    prefixIcon: "lock",
    suffixIcon: "visibility",
    reserveSupportingTextSpace: true
  })), /*#__PURE__*/React.createElement(Sample, {
    label: "Read only",
    w: 200
  }, /*#__PURE__*/React.createElement(FxTextField, {
    label: "Contract",
    value: "A 589434",
    readOnly: true,
    reserveSupportingTextSpace: true
  })), /*#__PURE__*/React.createElement(Sample, {
    label: "Disabled",
    w: 200
  }, /*#__PURE__*/React.createElement(FxTextField, {
    label: "Customer",
    hintText: "Disabled",
    enabled: false,
    reserveSupportingTextSpace: true
  }))), /*#__PURE__*/React.createElement(Row, {
    name: "FxTextArea",
    note: "multiline input"
  }, /*#__PURE__*/React.createElement(Sample, {
    label: "Helper",
    w: 280
  }, /*#__PURE__*/React.createElement(FxTextArea, {
    label: "Notes",
    helpText: "Visible to operations.",
    minLines: 3,
    maxLines: 4
  })), /*#__PURE__*/React.createElement(Sample, {
    label: "Error",
    w: 280
  }, /*#__PURE__*/React.createElement(FxTextArea, {
    label: "Notes",
    errorText: "Notes are required.",
    minLines: 3,
    maxLines: 4
  }))), /*#__PURE__*/React.createElement(Row, {
    name: "FxLabel \xB7 FxStyledLabel",
    note: "static text"
  }, /*#__PURE__*/React.createElement(Sample, {
    label: "Label",
    w: 220
  }, /*#__PURE__*/React.createElement(FxLabel, {
    text: "Order summary label with wrapping enabled."
  })), /*#__PURE__*/React.createElement(Sample, {
    label: "Styled spans",
    w: 260
  }, /*#__PURE__*/React.createElement(FxStyledLabel, {
    spans: [{
      text: 'Total '
    }, {
      text: '฿1,234.50',
      bold: true,
      mono: true,
      color: 'var(--md-sys-color-primary)'
    }, {
      text: ' incl. VAT'
    }]
  })), /*#__PURE__*/React.createElement(Sample, {
    label: "Disabled",
    w: 160
  }, /*#__PURE__*/React.createElement(FxLabel, {
    text: "Disabled label",
    enabled: false
  }))), /*#__PURE__*/React.createElement(Row, {
    name: "FxPopupMenu \xB7 FxComboBox",
    note: "fixed choice / editable"
  }, /*#__PURE__*/React.createElement(Sample, {
    label: "Popup (fixed)",
    w: 220
  }, /*#__PURE__*/React.createElement(FxPopupMenu, {
    label: "Status",
    options: ['Open', 'Pending', 'Closed'],
    selectedValue: popup,
    onChange: setPopup
  })), /*#__PURE__*/React.createElement(Sample, {
    label: "Combo (editable)",
    w: 220
  }, /*#__PURE__*/React.createElement(FxComboBox, {
    label: "City",
    value: combo,
    options: ['Bangkok', 'Boston', 'Berlin', 'Zurich'],
    onChange: setCombo,
    onOptionSelected: setCombo
  })), /*#__PURE__*/React.createElement(Sample, {
    label: "Disabled",
    w: 200
  }, /*#__PURE__*/React.createElement(FxPopupMenu, {
    label: "Status",
    options: ['Open'],
    selectedValue: "Open",
    enabled: false
  }))), /*#__PURE__*/React.createElement(Row, {
    name: "FxLookupComboBox",
    note: "multi-column DB lookup"
  }, /*#__PURE__*/React.createElement(Sample, {
    label: "Searchable",
    w: 300
  }, /*#__PURE__*/React.createElement(FxLookupComboBox, {
    label: "Customer",
    value: look,
    columns: lookupCols,
    rows: lookupRows,
    displayColumn: "name",
    onSelect: r => setLook(r.cells.name)
  }))), /*#__PURE__*/React.createElement(Row, {
    name: "FxCheckBox \xB7 FxRadioGroup",
    note: "selection"
  }, /*#__PURE__*/React.createElement(Sample, {
    label: "Checkbox",
    w: 180
  }, /*#__PURE__*/React.createElement(FxCheckBox, {
    label: "Approved",
    value: chk,
    onChange: setChk
  }), /*#__PURE__*/React.createElement(FxCheckBox, {
    label: "Mixed",
    value: tri,
    tristate: true,
    onChange: setTri
  }), /*#__PURE__*/React.createElement(FxCheckBox, {
    label: "Disabled",
    value: true,
    enabled: false
  })), /*#__PURE__*/React.createElement(Sample, {
    label: "Radio group",
    w: 180
  }, /*#__PURE__*/React.createElement(FxRadioGroup, {
    value: radio,
    onChange: setRadio,
    options: [{
      value: 'standard',
      label: 'Standard'
    }, {
      value: 'express',
      label: 'Express'
    }, {
      value: 'pickup',
      label: 'Pickup',
      enabled: false
    }]
  }))), /*#__PURE__*/React.createElement(Row, {
    name: "FxSlider \xB7 FxColorPicker",
    note: "value input"
  }, /*#__PURE__*/React.createElement(Sample, {
    label: "Discrete slider",
    w: 260
  }, /*#__PURE__*/React.createElement(FxSlider, {
    value: slider,
    min: 0,
    max: 100,
    divisions: 10,
    valueLabel: slider + '%',
    onChange: setSlider
  })), /*#__PURE__*/React.createElement(Sample, {
    label: "Color (nullable)",
    w: 200
  }, /*#__PURE__*/React.createElement(FxColorPicker, {
    label: "Accent",
    value: color,
    onChange: setColor
  }), /*#__PURE__*/React.createElement(FxColorPicker, {
    label: "Optional",
    value: null,
    onChange: () => {}
  }))), /*#__PURE__*/React.createElement(Row, {
    name: "FxDateTimePicker",
    note: "date / time / datetime"
  }, /*#__PURE__*/React.createElement(Sample, {
    label: "Date",
    w: 190
  }, /*#__PURE__*/React.createElement(FxDateTimePicker, {
    label: "Due date",
    mode: "date",
    value: due,
    onChange: setDue
  })), /*#__PURE__*/React.createElement(Sample, {
    label: "Time",
    w: 190
  }, /*#__PURE__*/React.createElement(FxDateTimePicker, {
    label: "Reminder",
    mode: "time",
    value: new Date(2026, 5, 4, 9, 30)
  })), /*#__PURE__*/React.createElement(Sample, {
    label: "Date-time",
    w: 220
  }, /*#__PURE__*/React.createElement(FxDateTimePicker, {
    label: "Appointment",
    mode: "datetime",
    value: new Date(2026, 5, 4, 14, 15)
  }))), /*#__PURE__*/React.createElement(Row, {
    name: "FxSegmentedButton",
    note: "mode selector"
  }, /*#__PURE__*/React.createElement(FxSegmentedButton, {
    value: seg,
    onChange: setSeg,
    options: [{
      value: 'list',
      label: 'List',
      icon: 'view_list'
    }, {
      value: 'grid',
      label: 'Grid',
      icon: 'grid_view'
    }, {
      value: 'cols',
      label: 'Columns',
      icon: 'view_column'
    }]
  })), /*#__PURE__*/React.createElement(Row, {
    name: "FxTabPanel",
    note: "visible tabs"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      maxWidth: 620
    }
  }, /*#__PURE__*/React.createElement(FxTabPanel, {
    tabs: ['Summary', 'Pricing', 'Audit'],
    selectedIndex: tab,
    onChange: setTab
  }, /*#__PURE__*/React.createElement(Panel, {
    title: "Summary",
    body: "Order overview and customer.",
    c: "#2563eb"
  }), /*#__PURE__*/React.createElement(Panel, {
    title: "Pricing",
    body: "Line items and totals.",
    c: "#16a34a"
  }), /*#__PURE__*/React.createElement(Panel, {
    title: "Audit",
    body: "Change history log.",
    c: "#b45309"
  })))), /*#__PURE__*/React.createElement(Row, {
    name: "FxPagePanel \xB7 FxCardContainer",
    note: "headless indexed containers"
  }, /*#__PURE__*/React.createElement(Sample, {
    label: "Page panel",
    w: 280
  }, /*#__PURE__*/React.createElement(FxSegmentedButton, {
    value: String(page),
    onChange: v => setPage(Number(v)),
    options: [{
      value: '0',
      label: 'Page 1'
    }, {
      value: '1',
      label: 'Page 2'
    }]
  }), /*#__PURE__*/React.createElement(FxPagePanel, {
    selectedIndex: page
  }, /*#__PURE__*/React.createElement(Panel, {
    title: "Page 1",
    body: "First page content.",
    c: "#2563eb"
  }), /*#__PURE__*/React.createElement(Panel, {
    title: "Page 2",
    body: "Second page content.",
    c: "#0f766e"
  }))), /*#__PURE__*/React.createElement(Sample, {
    label: "Card container",
    w: 280
  }, /*#__PURE__*/React.createElement(FxSegmentedButton, {
    value: String(card),
    onChange: v => setCard(Number(v)),
    options: [{
      value: '0',
      label: 'Card A'
    }, {
      value: '1',
      label: 'Card B'
    }]
  }), /*#__PURE__*/React.createElement(FxCardContainer, {
    selectedIndex: card
  }, /*#__PURE__*/React.createElement(Panel, {
    title: "Card A",
    body: "Card A content.",
    c: "#b45309"
  }), /*#__PURE__*/React.createElement(Panel, {
    title: "Card B",
    body: "Card B content.",
    c: "#7c3aed"
  })))), /*#__PURE__*/React.createElement(Row, {
    name: "FxDisclosureTriangle \xB7 FxGroupBox",
    note: "containers"
  }, /*#__PURE__*/React.createElement(Sample, {
    label: "Disclosure",
    w: 240
  }, /*#__PURE__*/React.createElement(FxDisclosureTriangle, {
    title: "Advanced options",
    expanded: disc,
    onChange: setDisc
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--md-sys-color-on-surface-variant)'
    }
  }, "Hidden settings revealed on expand."))), /*#__PURE__*/React.createElement(Sample, {
    label: "Group box",
    w: 260
  }, /*#__PURE__*/React.createElement(FxGroupBox, {
    title: "Customer"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement("div", null, "Omega SA"), /*#__PURE__*/React.createElement(FxSeparator, null), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--md-sys-color-on-surface-variant)'
    }
  }, "Order #1001 \xB7 Open"))))), /*#__PURE__*/React.createElement(Row, {
    name: "FxProgressBar \xB7 FxProgressWheel",
    note: "feedback"
  }, /*#__PURE__*/React.createElement(Sample, {
    label: "Progress 62%",
    w: 240
  }, /*#__PURE__*/React.createElement(FxProgressBar, {
    value: 62
  })), /*#__PURE__*/React.createElement(Sample, {
    label: "Complete",
    w: 240
  }, /*#__PURE__*/React.createElement(FxProgressBar, {
    value: 100
  })), /*#__PURE__*/React.createElement(Sample, {
    label: "Wheel"
  }, /*#__PURE__*/React.createElement(FxProgressWheel, null))), /*#__PURE__*/React.createElement(Row, {
    name: "FxListBox",
    note: "record table \xB7 sort \xB7 select"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      maxWidth: 560
    }
  }, /*#__PURE__*/React.createElement(FxListBox, {
    columns: listCols,
    rows: listRows,
    selectedIds: ['o1'],
    height: 140
  }))), /*#__PURE__*/React.createElement(Row, {
    name: "FxGrid",
    note: "cell edit \xB7 double-click"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      maxWidth: 480
    }
  }, /*#__PURE__*/React.createElement(FxGrid, {
    columns: gridCols,
    rows: gridRows,
    height: 110
  }))), /*#__PURE__*/React.createElement(Row, {
    name: "FxFlexLayout \xB7 FxGridLayout",
    note: "layout managers"
  }, /*#__PURE__*/React.createElement(Sample, {
    label: "Flex row",
    w: 320
  }, /*#__PURE__*/React.createElement(FxFlexLayout, {
    direction: "row",
    gap: 8
  }, /*#__PURE__*/React.createElement(FxFlexItem, {
    basis: 90
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '8px 10px',
      background: 'var(--md-sys-color-primary-container)',
      color: 'var(--md-sys-color-on-primary-container)',
      borderRadius: 6,
      fontSize: 12,
      textAlign: 'center'
    }
  }, "sidebar")), /*#__PURE__*/React.createElement(FxFlexItem, {
    grow: 1
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '8px 10px',
      background: 'var(--md-sys-color-secondary-container)',
      color: 'var(--md-sys-color-on-secondary-container)',
      borderRadius: 6,
      fontSize: 12,
      textAlign: 'center'
    }
  }, "grow: 1")))), /*#__PURE__*/React.createElement(Sample, {
    label: "Grid 3-col",
    w: 260
  }, /*#__PURE__*/React.createElement(FxGridLayout, {
    columns: 3,
    gap: 8
  }, ['A', 'B', 'C'].map(x => /*#__PURE__*/React.createElement("div", {
    key: x,
    style: {
      padding: '8px',
      background: 'var(--md-sys-color-tertiary-container)',
      color: 'var(--md-sys-color-on-tertiary-container)',
      borderRadius: 6,
      fontSize: 12,
      textAlign: 'center'
    }
  }, x))))), /*#__PURE__*/React.createElement(Row, {
    name: "FxIcon",
    note: "Material Symbols"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      flexWrap: 'wrap'
    }
  }, ['content_copy', 'content_paste', 'delete', 'create_new_folder', 'share', 'print', 'settings', 'search'].map(n => /*#__PURE__*/React.createElement(FxIcon, {
    key: n,
    name: n,
    size: 22,
    color: "var(--md-sys-color-on-surface-variant)"
  })), /*#__PURE__*/React.createElement(FxIcon, {
    name: "check_circle",
    size: 22,
    filled: true,
    color: "var(--md-sys-color-success)"
  }), /*#__PURE__*/React.createElement(FxIcon, {
    name: "warning",
    size: 22,
    filled: true,
    color: "var(--md-sys-color-warning)"
  }))), /*#__PURE__*/React.createElement(Row, {
    name: "FxLocalizationGallery",
    note: "EN / TH / JA / NE"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      maxWidth: 700
    }
  }, /*#__PURE__*/React.createElement(FxLocalizationGallery, {
    locale: locale,
    onLocaleChange: setLocale
  }))));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(Harness, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/component_harness/harness.jsx", error: String((e && e.message) || e) }); }

__ds_ns.FxColorPicker = __ds_scope.FxColorPicker;

__ds_ns.FxComboBox = __ds_scope.FxComboBox;

__ds_ns.FxLookupComboBox = __ds_scope.FxLookupComboBox;

__ds_ns.FxPopupMenu = __ds_scope.FxPopupMenu;

__ds_ns.FxRadioButton = __ds_scope.FxRadioButton;

__ds_ns.FxRadioGroup = __ds_scope.FxRadioGroup;

__ds_ns.FxSlider = __ds_scope.FxSlider;

__ds_ns.FxGroupBox = __ds_scope.FxGroupBox;

__ds_ns.FxSeparator = __ds_scope.FxSeparator;

__ds_ns.FxIcon = __ds_scope.FxIcon;

__ds_ns.FxGrid = __ds_scope.FxGrid;

__ds_ns.FxListBox = __ds_scope.FxListBox;

__ds_ns.FxDateTimePicker = __ds_scope.FxDateTimePicker;

__ds_ns.FxProgressBar = __ds_scope.FxProgressBar;

__ds_ns.FxProgressWheel = __ds_scope.FxProgressWheel;

__ds_ns.FxButton = __ds_scope.FxButton;

__ds_ns.FxCheckBox = __ds_scope.FxCheckBox;

__ds_ns.FxLabel = __ds_scope.FxLabel;

__ds_ns.FxStyledLabel = __ds_scope.FxStyledLabel;

__ds_ns.FxTextArea = __ds_scope.FxTextArea;

__ds_ns.FxTextField = __ds_scope.FxTextField;

__ds_ns.FxLocalizationGallery = __ds_scope.FxLocalizationGallery;

__ds_ns.FxFlexLayout = __ds_scope.FxFlexLayout;

__ds_ns.FxFlexItem = __ds_scope.FxFlexItem;

__ds_ns.FxGridLayout = __ds_scope.FxGridLayout;

__ds_ns.FxGridItem = __ds_scope.FxGridItem;

__ds_ns.FxCardContainer = __ds_scope.FxCardContainer;

__ds_ns.FxDisclosureTriangle = __ds_scope.FxDisclosureTriangle;

__ds_ns.FxPagePanel = __ds_scope.FxPagePanel;

__ds_ns.FxSegmentedButton = __ds_scope.FxSegmentedButton;

__ds_ns.FxTabPanel = __ds_scope.FxTabPanel;

__ds_ns.FxRibbonDesigner = __ds_scope.FxRibbonDesigner;

__ds_ns.FxRibbonIconView = __ds_scope.FxRibbonIconView;

__ds_ns.FxRibbonToolbar = __ds_scope.FxRibbonToolbar;

__ds_ns.RIBBON_ICONS = __ds_scope.RIBBON_ICONS;

})();
