# confidential-label

- Kind: component of the group brand-identity
- Element: `src/components/brand-identity/confidential-label`
- Spec file: `src/components/brand-identity/confidential-label/confidential-label.spec.ts`
- Run: `npm run test:elements -- src/components/brand-identity/confidential-label/confidential-label.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-confidential-label`
- [x] Renders `bx-confidential-label` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-confidential-label`: settings

- [ ] `block` (`boolean`, default `false`): what it changes; the attribute `block`, which the component writes back
- [ ] `level` (`string`, default `'confidential'`): what it changes; the attribute `level`, which the component writes back
- [ ] `note` (`string`, default `''`): what it changes; the attribute `note`

### `bx-confidential-label`: parts

- [ ] part `base`: The label.
- [ ] part `icon`: The lock icon.
- [ ] part `level`: The handling level in words.
- [ ] part `note`: The handling instruction, when `note` is set.

### `bx-confidential-label`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-confidential-label--block`
- [ ] modifier `.bx-confidential-label--restricted`
- [ ] the classes of its parts: `__icon`, `__level`, `__note`
