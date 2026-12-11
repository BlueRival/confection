# address-entry

- Kind: component of the group inputs
- Element: `src/components/inputs/address-entry`
- Spec file: `src/components/inputs/address-entry/address-entry.spec.ts`
- Run: `npm run test:elements -- src/components/inputs/address-entry/address-entry.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-address-entry`
- [x] Renders `bx-address-entry` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-address-entry`: settings

- [x] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [ ] `errors` (`"city" | "state" | "street" | "unit" | "zip" | string`, default `{}`): what it changes
- [x] `legend` (`string`, default `'Mailing address'`): what it changes; the attribute `legend`
- [ ] `name` (`string`, default `''`): what it changes; the attribute `name`, which the component writes back
- [x] `optionalAddress` (`boolean`, default `false`): what it changes; the attribute `optional-address`, which the component writes back
- [ ] `values` (`"city" | "state" | "street" | "unit" | "zip" | string`, default `{}`): what it changes

### `bx-address-entry`: events

- [ ] `bx-address-invalid` (detail `{ errors: Partial<Record<"street" | "unit" | "city" | "state" | "zip", string>>; }`): When the form is submitted and the address has problems. The submit is stopped. Detail: `{ errors }`, the messages by field name.

### `bx-address-entry`: methods

- [ ] `validate() => Promise<boolean>`: Checks the five fields and shows the problems. Resolves to true when the address is fine.

### `bx-address-entry`: parts

- [x] part `base`: The outer container.
- [x] part `city`: The city field.
- [x] part `error-summary`: The summary of the problems.
- [x] part `group`: The fieldset that groups the fields.
- [x] part `legend`: The legend of the group.
- [x] part `state`: The state select.
- [x] part `street`: The street address field.
- [x] part `unit`: The apartment, suite, or unit field.
- [x] part `zip`: The ZIP code field.

### `bx-address-entry`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-address-entry__field--error`
- [x] the classes of its parts: `__field--error`, `__fields`, `__legend`
