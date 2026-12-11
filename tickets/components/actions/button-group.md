# button-group

- Kind: component of the group actions
- Element: `src/components/actions/button-group`
- Spec file: `src/components/actions/button-group/button-group.spec.ts`
- Run: `npm run test:elements -- src/components/actions/button-group/button-group.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-button-group`
- [x] Renders `bx-button-group` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-button-group`: settings

- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `orientation` (`string`, default `'horizontal'`): what it changes; the attribute `orientation`, which the component writes back
- [x] `toolbar` (`boolean`, default `false`): what it changes; the attribute `toolbar`, which the component writes back
- [ ] `variant` (`string`, default `'attached'`): what it changes; the attribute `variant`, which the component writes back

### `bx-button-group`: slots

- [x] the default slot: The buttons.

### `bx-button-group`: parts

- [x] part `group`: The element with the `group` or `toolbar` role that holds the buttons.

### `bx-button-group`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-button-group--attached`
- [ ] modifier `.bx-button-group--stack-narrow`
- [ ] modifier `.bx-button-group--stacked`
- [x] modifier `.bx-button-group--vertical`
- [ ] the classes of its parts: `__item`
