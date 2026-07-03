// FxDesktop DS — Explorer ribbon sample definition.
// Mirrors FxRibbonSamples.explorer() from the FxDesktop Flutter package
// (Windows File Explorer ribbon reference). Data only — no UI.

export const RIBBON_ICONS = {
  pin: 'push_pin', copy: 'content_copy', paste: 'content_paste', cut: 'content_cut',
  copy_path: 'link', paste_shortcut: 'content_paste_go',
  move_to: 'drive_file_move', copy_to: 'file_copy', delete: 'delete', rename: 'edit_note',
  new_folder: 'create_new_folder', new_item: 'note_add', easy_access: 'bolt',
  properties: 'info', open: 'open_in_new', edit: 'edit', history: 'history',
  select_all: 'select_all', select_none: 'deselect', invert_selection: 'flip',
  share: 'share', email: 'mail', zip: 'folder_zip', burn: 'album', print: 'print',
  fax: 'fax', people: 'group', user: 'person',
  view_layout: 'grid_view', sort: 'sort', columns: 'view_column', options: 'settings',
};

export const explorerRibbon = {
  name: 'Explorer Ribbon',
  applicationButtonLabel: 'File',
  tabs: [
    {
      caption: 'Home', keyTip: 'H',
      groups: [
        {
          caption: 'Clipboard',
          items: [
            { kind: 'large', caption: 'Pin to Quick\naccess', icon: 'pin', tag: 'clipboard.pin_quick_access' },
            { kind: 'small', caption: 'Copy', icon: 'copy', keyTip: 'C', tag: 'clipboard.copy' },
            { kind: 'large', caption: 'Paste', icon: 'paste', keyTip: 'V', tag: 'clipboard.paste' },
            { kind: 'small', caption: 'Cut', icon: 'cut', keyTip: 'X', tag: 'clipboard.cut' },
            { kind: 'small', caption: 'Copy path', icon: 'copy_path', tag: 'clipboard.copy_path' },
            { kind: 'small', caption: 'Paste shortcut', icon: 'paste_shortcut', tag: 'clipboard.paste_shortcut' },
          ],
        },
        {
          caption: 'Organize',
          items: [
            { kind: 'medium', caption: 'Move to', icon: 'move_to', split: true, tag: 'organize.move_to', menuItems: [{ caption: 'Documents', tag: 'organize.move_to.docs' }, { caption: 'Desktop', tag: 'organize.move_to.desktop' }, { caption: 'Downloads', tag: 'organize.move_to.downloads' }, { caption: 'Choose location…', tag: 'organize.move_to.choose' }] },
            { kind: 'medium', caption: 'Copy to', icon: 'copy_to', split: true, tag: 'organize.copy_to', menuItems: [{ caption: 'Documents', tag: 'organize.copy_to.docs' }, { caption: 'Desktop', tag: 'organize.copy_to.desktop' }, { caption: 'Choose location…', tag: 'organize.copy_to.choose' }] },
            { kind: 'columnBreak' },
            { kind: 'medium', caption: 'Delete', icon: 'delete', keyTip: 'D', split: true, tag: 'organize.delete', menuItems: [{ caption: 'Recycle', tag: 'organize.delete.recycle' }, { caption: 'Permanently delete', tag: 'organize.delete.permanent' }] },
            { kind: 'medium', caption: 'Rename', icon: 'rename', tag: 'organize.rename' },
          ],
        },
        {
          caption: 'New',
          items: [
            { kind: 'large', caption: 'New\nfolder', icon: 'new_folder', tag: 'new.folder' },
            { kind: 'small', caption: 'New item', icon: 'new_item', dropdown: true, tag: 'new.item', menuItems: [{ caption: 'Folder', tag: 'new.item.folder' }, { caption: 'Shortcut', tag: 'new.item.shortcut' }, { caption: 'Text Document', tag: 'new.item.text' }] },
            { kind: 'medium', caption: 'Easy access', icon: 'easy_access', dropdown: true, tag: 'new.easy_access', menuItems: [{ caption: 'Include in library', tag: 'new.easy_access.library' }, { caption: 'Pin to Start', tag: 'new.easy_access.start' }, { caption: 'Map as drive', tag: 'new.easy_access.map' }] },
          ],
        },
        {
          caption: 'Open',
          items: [
            { kind: 'large', caption: 'Properties', icon: 'properties', split: true, tag: 'open.properties', menuItems: [{ caption: 'Properties', tag: 'open.properties.dialog' }, { caption: 'Remove properties', tag: 'open.properties.remove' }] },
            { kind: 'medium', caption: 'Open', icon: 'open', split: true, tag: 'open.open', menuItems: [{ caption: 'Open', tag: 'open.open.default' }, { caption: 'Open with…', tag: 'open.open.with' }] },
            { kind: 'medium', caption: 'Edit', icon: 'edit', tag: 'open.edit' },
            { kind: 'medium', caption: 'History', icon: 'history', tag: 'open.history' },
          ],
        },
        {
          caption: 'Select',
          items: [
            { kind: 'small', caption: 'Select all', icon: 'select_all', tag: 'select.all' },
            { kind: 'small', caption: 'Select none', icon: 'select_none', tag: 'select.none' },
            { kind: 'small', caption: 'Invert selection', icon: 'invert_selection', tag: 'select.invert' },
          ],
        },
      ],
    },
    {
      caption: 'Share', keyTip: 'S',
      groups: [
        {
          caption: 'Send',
          items: [
            { kind: 'large', caption: 'Share', icon: 'share', tag: 'share.share' },
            { kind: 'small', caption: 'Email', icon: 'email', tag: 'share.email' },
            { kind: 'small', caption: 'Zip', icon: 'zip', tag: 'share.zip' },
          ],
        },
        {
          caption: 'Share with',
          items: [
            { kind: 'small', caption: 'Burn to disc', icon: 'burn', tag: 'share.burn' },
            { kind: 'small', caption: 'Print', icon: 'print', tag: 'share.print' },
            { kind: 'small', caption: 'Fax', icon: 'fax', tag: 'share.fax' },
            { kind: 'columnBreak' },
            { kind: 'medium', caption: 'Homegroup', icon: 'people', tag: 'share.homegroup' },
            { kind: 'medium', caption: 'Specific people…', icon: 'people', tag: 'share.specific_people' },
          ],
        },
      ],
    },
    {
      caption: 'View', keyTip: 'V',
      groups: [
        {
          caption: 'Layout',
          items: [
            { kind: 'large', caption: 'Layout', icon: 'view_layout', dropdown: true, tag: 'view.layout', menuItems: [{ caption: 'Extra large icons', tag: 'view.layout.xl' }, { caption: 'Large icons', tag: 'view.layout.lg' }, { caption: 'Medium icons', tag: 'view.layout.md' }, { caption: 'List', tag: 'view.layout.list' }, { caption: 'Details', tag: 'view.layout.details' }] },
            { kind: 'medium', caption: 'Sort by', icon: 'sort', dropdown: true, tag: 'view.sort', menuItems: [{ caption: 'Name', tag: 'view.sort.name' }, { caption: 'Date modified', tag: 'view.sort.date' }, { caption: 'Type', tag: 'view.sort.type' }, { caption: 'Size', tag: 'view.sort.size' }] },
            { kind: 'medium', caption: 'Columns', icon: 'columns', dropdown: true, tag: 'view.columns', menuItems: [{ caption: 'Name', tag: 'view.columns.name' }, { caption: 'Date', tag: 'view.columns.date' }, { caption: 'Choose columns…', tag: 'view.columns.choose' }] },
            { kind: 'columnBreak' },
            { kind: 'gallery', caption: 'Panes', tag: 'view.panes', selectedTag: 'view.panes.details', items: [
              { caption: 'Nav', tag: 'view.panes.nav', color: 'var(--md-sys-color-primary-container)' },
              { caption: 'Prev', tag: 'view.panes.preview', color: 'var(--md-sys-color-tertiary-container)' },
              { caption: 'Details', tag: 'view.panes.details', color: 'var(--md-sys-color-secondary-container)' },
            ] },
          ],
        },
        {
          caption: 'Show/hide',
          items: [
            { kind: 'checkbox', caption: 'Item checkboxes', tag: 'view.checkboxes', active: true },
            { kind: 'checkbox', caption: 'File name extensions', tag: 'view.extensions', active: false },
            { kind: 'checkbox', caption: 'Hidden items', tag: 'view.hidden', active: false },
            { kind: 'separator' },
            { kind: 'toggle', caption: 'Preview pane', icon: 'view_layout', tag: 'view.preview', active: false },
          ],
        },
      ],
    },
    {
      caption: 'Picture Tools', keyTip: 'P', contextual: true, contextGroup: 'Picture', accentColor: '#b45309',
      groups: [
        {
          caption: 'Adjust',
          items: [
            { kind: 'large', caption: 'Rotate', icon: 'invert_selection', dropdown: true, tag: 'pic.rotate', menuItems: [{ caption: 'Rotate right', tag: 'pic.rotate.r' }, { caption: 'Rotate left', tag: 'pic.rotate.l' }, { caption: 'Flip horizontal', tag: 'pic.rotate.fh' }] },
            { kind: 'medium', caption: 'Crop', icon: 'edit', tag: 'pic.crop' },
            { kind: 'toggle', caption: 'Grayscale', icon: 'view_layout', tag: 'pic.grayscale', active: false },
            { kind: 'checkbox', caption: 'Lock aspect', tag: 'pic.lock', active: true },
          ],
        },
        {
          caption: 'Styles',
          items: [
            { kind: 'gallery', caption: 'Frames', tag: 'pic.frames', selectedTag: 'pic.frames.soft', items: [
              { caption: 'None', tag: 'pic.frames.none' },
              { caption: 'Soft', tag: 'pic.frames.soft', color: 'var(--md-sys-color-primary-container)' },
              { caption: 'Bevel', tag: 'pic.frames.bevel', color: 'var(--md-sys-color-secondary-container)' },
            ] },
          ],
        },
      ],
    },
  ],
};
