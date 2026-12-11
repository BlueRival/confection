# tag

- Kind: component of the group status
- Element: `src/components/status/tag`
- Spec file: `src/components/status/tag/tag.spec.ts`
- Run: `npm run test:elements -- src/components/status/tag/tag.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-tag`
- [x] Renders `bx-tag` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-tag`: settings

- [x] `color` (`string`, default `''`): what it changes; the attribute `color`, which the component writes back
- [x] `iconName` (`IconName | ''`, default `''`): what it changes; the attribute `icon-name`
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `variant` (`string`, default `'neutral'`): what it changes; the attribute `variant`, which the component writes back

### `bx-tag`: parts

- [x] part `base`: The outlined label.
- [x] part `icon`: The leading icon, when `icon-name` is set.
- [x] part `label`: The category name.

### `bx-tag`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-tag--brand`
- [x] the classes of its parts: `__icon`, `__label`
- [ ] the states it styles by attribute: `data-color`
