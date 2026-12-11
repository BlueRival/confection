# split-button

- Kind: component of the group actions
- Element: `src/components/actions/split-button`
- Spec file: `src/components/actions/split-button/split-button.spec.ts`
- Run: `npm run test:elements -- src/components/actions/split-button/split-button.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-split-button`
- [x] Renders `bx-split-button` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-split-button`: settings

- [x] `align` (`string`, default `'start'`): what it changes; the attribute `align`, which the component writes back
- [x] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [x] `iconStart` (`IconName`): what it changes; the attribute `icon-start`
- [ ] `items` (`MenuItem[]`, default `[]`): what it changes
- [x] `loading` (`boolean`, default `false`): what it changes; the attribute `loading`, which the component writes back
- [x] `menuLabel` (`string`, default `'More actions'`): what it changes; the attribute `menu-label`
- [x] `open` (`boolean`, default `false`): what it changes; the attribute `open`, which the component writes back
- [x] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [x] `variant` (`string`, default `'primary'`): what it changes; the attribute `variant`, which the component writes back

### `bx-split-button`: events

- [ ] `bx-select` (detail `{ value: string; }`): When the user chooses a menu item. `detail.value` is the item's `value`, or its `label`.

### `bx-split-button`: slots

- [x] the default slot: The label of the main button.

### `bx-split-button`: parts

- [x] part `container`: The wrapper that the menu is positioned against.
- [x] part `divider`: A line between groups of items.
- [x] part `item`: One menu item.
- [x] part `main`: The main action button.
- [x] part `menu`: The raised list of items.
- [x] part `toggle`: The button that opens the menu.

### `bx-split-button`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-split-button--above`
- [ ] modifier `.bx-split-button--end`
- [x] modifier `.bx-split-button--lg`
- [x] modifier `.bx-split-button--open`
- [x] modifier `.bx-split-button--primary`
- [x] modifier `.bx-split-button--secondary`
- [x] modifier `.bx-split-button--sm`
- [x] modifier `.bx-split-button__item--warning`
- [x] the classes of its parts: `__chevron`, `__divider`, `__group`, `__icon`, `__item`, `__item--warning`, `__main`, `__menu`, `__toggle`
- [ ] the states it styles by attribute: `aria-disabled`
