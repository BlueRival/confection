# export-button

- Kind: component of the group actions
- Element: `src/components/actions/export-button`
- Spec file: `src/components/actions/export-button/export-button.spec.ts`
- Run: `npm run test:elements -- src/components/actions/export-button/export-button.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-export-button`
- [x] Renders `bx-export-button` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-export-button`: settings

- [ ] `align` (`string`, default `'start'`): what it changes; the attribute `align`, which the component writes back
- [ ] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [ ] `formats` (`ExportFormat[]`, default `[...DEFAULTS.formats]`): what it changes
- [ ] `items` (`MenuItem[]`, default `[]`): what it changes
- [ ] `label` (`string`, default `'Export'`): what it changes; the attribute `label`
- [ ] `loading` (`boolean`, default `false`): what it changes; the attribute `loading`, which the component writes back
- [ ] `open` (`boolean`, default `false`): what it changes; the attribute `open`, which the component writes back
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [ ] `variant` (`string`, default `'secondary'`): what it changes; the attribute `variant`, which the component writes back

### `bx-export-button`: events

- [ ] `bx-export` (detail `{ format: string | undefined; }`): When the user chooses a format. `detail.format` is the format, such as `csv`.
- [ ] `bx-select` (detail `{ value: string; }`): When the user chooses a menu item. `detail.value` is the item's `value`, or its `label`.

### `bx-export-button`: parts

- [ ] part `container`: The wrapper that the menu is positioned against.
- [ ] part `item`: One format.
- [ ] part `menu`: The raised list of formats.
- [ ] part `trigger`: The button.

### `bx-export-button`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-export-button--busy`
- [ ] modifier `.bx-export-button--open`
- [ ] the classes of its parts: `__chevron`
