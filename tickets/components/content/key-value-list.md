# key-value-list

- Kind: component of the group content
- Element: `src/components/content/key-value-list`
- Spec file: `src/components/content/key-value-list/key-value-list.spec.ts`
- Run: `npm run test:elements -- src/components/content/key-value-list/key-value-list.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-key-value-list`, `bx-key-value-list-row`
- [x] Renders `bx-key-value-list` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-key-value-list`: settings

- [ ] `rows` (`KeyValueRow[]`, default `[]`): what it changes
- [ ] `skeletonActive` (`boolean`, default `false`): what it changes; the attribute `skeleton-active`, which the component writes back
- [ ] `skeletonRows` (`number`, default `5`): what it changes; the attribute `skeleton-rows`
- [ ] `variant` (`string`, default `'default'`): what it changes; the attribute `variant`, which the component writes back

### `bx-key-value-list`: methods

- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-key-value-list`: slots

- [ ] the default slot: The rows: `bx-key-value-list-row` elements.

### `bx-key-value-list`: parts

- [ ] part `base`: The list, a `dl` element.
- [ ] part `key`: The label of a pair, a `dt` element.
- [ ] part `row`: One pair of a label and a value.
- [ ] part `skeleton`: 
- [ ] part `value`: The value, a `dd` element.

### `bx-key-value-list`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### `bx-key-value-list-row`: settings

- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`

### `bx-key-value-list-row`: slots

- [ ] the default slot: The value. Text, a link, or other inline content.

### `bx-key-value-list-row`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-key-value-list--bordered`
- [ ] modifier `.bx-key-value-list--inline`
- [ ] the classes of its parts: `__key`, `__row`, `__value`
- [ ] the states it styles by attribute: `data-whole`
