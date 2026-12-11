# switch

- Kind: component of the group inputs
- Element: `src/components/inputs/switch`
- Spec file: `src/components/inputs/switch/switch.spec.ts`
- Run: `npm run test:elements -- src/components/inputs/switch/switch.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-switch`
- [x] Renders `bx-switch` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-switch`: settings

- [ ] `checked` (`boolean`, default `false`): what it changes; the attribute `checked`, which the component writes back
- [x] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [x] `error` (`string`, default `''`): what it changes; the attribute `error`, which the component writes back
- [x] `hideLabel` (`boolean`, default `false`): what it changes; the attribute `hide-label`
- [x] `hint` (`string`, default `''`): what it changes; the attribute `hint`
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `name` (`string`, default `''`): what it changes; the attribute `name`, which the component writes back
- [ ] `optional` (`boolean`, default `false`): what it changes; the attribute `optional`, which the component writes back
- [ ] `required` (`boolean`, default `false`): what it changes; the attribute `required`, which the component writes back
- [x] `showState` (`boolean`, default `false`): what it changes; the attribute `show-state`, which the component writes back
- [ ] `value` (`string`, default `'on'`): what it changes; the attribute `value`

### `bx-switch`: parts

- [x] part `field`: 
- [x] part `hint`: The hint under the label.
- [x] part `input`: The native checkbox with the switch role.
- [x] part `label`: The label.
- [x] part `row`: The row that holds the label, hint, state text, and track.
- [x] part `state`: The "On" or "Off" text.
- [x] part `thumb`: The drawn thumb.
- [x] part `track`: The drawn track.

### `bx-switch`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-switch--has-state`
- [x] the classes of its parts: `__hint`, `__icon`, `__input`, `__label`, `__state`, `__thumb`, `__track`
