# select

- Kind: component of the group inputs
- Element: `src/components/inputs/select`
- Spec file: `src/components/inputs/select/select.spec.ts`
- Run: `npm run test:elements -- src/components/inputs/select/select.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-select`
- [x] Renders `bx-select` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-select`: settings

- [ ] `autocomplete` (`string | undefined`): what it changes; the attribute `autocomplete`
- [ ] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [ ] `error` (`string`, default `''`): what it changes; the attribute `error`, which the component writes back
- [ ] `hideLabel` (`boolean`, default `false`): what it changes; the attribute `hide-label`
- [ ] `hint` (`string`, default `''`): what it changes; the attribute `hint`
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `name` (`string`, default `''`): what it changes; the attribute `name`, which the component writes back
- [ ] `open` (`boolean`, default `false`): what it changes; the attribute `open`, which the component writes back
- [ ] `optional` (`boolean`, default `false`): what it changes; the attribute `optional`, which the component writes back
- [ ] `options` (`SelectItem[]`, default `[]`): what it changes
- [ ] `placeholder` (`string`, default `''`): what it changes; the attribute `placeholder`
- [ ] `required` (`boolean`, default `false`): what it changes; the attribute `required`, which the component writes back
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`
- [ ] `value` (`string`, default `''`): what it changes; the attribute `value`

### `bx-select`: parts

- [ ] part `field`: The form field around the label, hint, error, and select.
- [ ] part `group`: The heading of a group of options.
- [ ] part `icon`: The chevron.
- [ ] part `listbox`: The list of options.
- [ ] part `option`: One option.
- [ ] part `select`: The control that shows the chosen option and takes the press.

### `bx-select`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-select--open`
- [ ] modifier `.bx-select__control--custom`
- [ ] modifier `.bx-select__control--empty`
- [ ] modifier `.bx-select__control--sm`
- [ ] modifier `.bx-select__item--active`
- [ ] modifier `.bx-select__item--placeholder`
- [ ] modifier `.bx-select__item--selected`
- [ ] modifier `.bx-select__list--sm`
- [ ] the classes of its parts: `__check`, `__check-icon`, `__control`, `__control--custom`, `__control--empty`, `__control--sm`, `__group`, `__icon`, `__item`, `__item--active`, `__item--placeholder`, `__item--selected`, `__item-label`, `__list`, `__list--sm`, `__option`, `__value`
- [ ] the states it styles by attribute: `aria-disabled`, `aria-invalid`
