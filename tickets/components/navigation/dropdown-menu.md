# dropdown-menu

- Kind: component of the group navigation
- Element: `src/components/navigation/dropdown-menu`
- Spec file: `src/components/navigation/dropdown-menu/dropdown-menu.spec.ts`
- Run: `npm run test:elements -- src/components/navigation/dropdown-menu/dropdown-menu.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-dropdown-menu`
- [x] Renders `bx-dropdown-menu` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-dropdown-menu`: settings

- [x] `align` (`string`, default `'start'`): what it changes; the attribute `align`, which the component writes back
- [x] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [x] `iconOnly` (`boolean`, default `false`): what it changes; the attribute `icon-only`, which the component writes back
- [ ] `items` (`DropdownMenuItem[]`, default `[]`): what it changes
- [x] `label` (`string`, default `'Actions'`): what it changes; the attribute `label`
- [x] `open` (`boolean`, default `false`): what it changes; the attribute `open`, which the component writes back
- [x] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [x] `variant` (`string`, default `'secondary'`): what it changes; the attribute `variant`, which the component writes back

### `bx-dropdown-menu`: events

- [ ] `bx-select` (detail `{ value: string; }`): When the user chooses an item. `detail.value` is the item's `value`, or its `label` when it has no value.

### `bx-dropdown-menu`: parts

- [x] part `divider`: A line between groups of items.
- [x] part `item`: One menu item.
- [x] part `menu`: The raised list of items.
- [x] part `trigger`: The button that opens the menu.

### `bx-dropdown-menu`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-dropdown-menu--above`
- [ ] modifier `.bx-dropdown-menu--end`
- [x] modifier `.bx-dropdown-menu--open`
- [x] modifier `.bx-dropdown-menu__item--warning`
- [x] the classes of its parts: `__chevron`, `__divider`, `__dots`, `__icon`, `__item`, `__item--warning`, `__menu`
- [ ] the states it styles by attribute: `aria-disabled`
