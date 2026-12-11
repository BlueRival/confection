# inline-edit

- Kind: component of the group inputs
- Element: `src/components/inputs/inline-edit`
- Spec file: `src/components/inputs/inline-edit/inline-edit.spec.ts`
- Run: `npm run test:elements -- src/components/inputs/inline-edit/inline-edit.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-inline-edit`
- [x] Renders `bx-inline-edit` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-inline-edit`: settings

- [x] `canEdit` (`boolean`, default `true`): what it changes; the attribute `can-edit`, which the component writes back
- [x] `editing` (`boolean`, default `false`): what it changes; the attribute `editing`, which the component writes back
- [ ] `error` (`string`, default `''`): what it changes; the attribute `error`
- [x] `fieldLabel` (`string`, default `''`): what it changes; the attribute `field-label`
- [ ] `headingLevel` (`number`, default `1`): what it changes; the attribute `heading-level`, which the component writes back
- [ ] `note` (`string`, default `''`): what it changes; the attribute `note`
- [x] `rowName` (`string`, default `''`): what it changes; the attribute `row-name`
- [ ] `saving` (`boolean`, default `false`): what it changes; the attribute `saving`, which the component writes back
- [x] `value` (`string`, default `''`): what it changes; the attribute `value`
- [ ] `variant` (`string`, default `'table-cell'`): what it changes; the attribute `variant`, which the component writes back

### `bx-inline-edit`: events

- [ ] `bx-cancel` (detail `void`): The user chose Cancel or pressed Escape. The element has closed the editor and restored the text.
- [ ] `bx-save` (detail `{ value: string; }`): The user chose Save or pressed Enter in the editor. `detail.value` is the text in the editor.

### `bx-inline-edit`: methods

- [ ] `cancel() => Promise<void>`: Closes the editor and keeps the value as it was.
- [ ] `open() => Promise<void>`: Opens the editor, when the reader may edit and it is not open already.
- [ ] `save() => Promise<void>`: Saves what the editor holds.

### `bx-inline-edit`: slots

- [x] slot `editor`: One `bx-text-input` or `bx-select`. The element sets its label, error, and read-only state. Its own `value` is the text the editor starts with.

### `bx-inline-edit`: parts

- [x] part `base`: The row that holds the value and the edit action.
- [x] part `cancel`: The Cancel button.
- [x] part `edit-action`: The button that opens the editor.
- [x] part `editor`: The region that holds the editor slot.
- [x] part `form`: The edit mode row that holds the editor, Save, and Cancel.
- [x] part `note`: The line that says who can edit, when the user may not.
- [x] part `save`: The Save button.
- [x] part `status`: The visually hidden line that announces a saved value.
- [x] part `value`: The value in read mode.

### `bx-inline-edit`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-inline-edit--heading`
- [x] the classes of its parts: `__cancel`, `__edit-action`, `__editor`, `__form`, `__note`, `__save`, `__value`
