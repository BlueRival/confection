# menu-button

- Kind: component of the group navigation
- Element: `src/components/navigation/menu-button`
- Spec file: `src/components/navigation/menu-button/menu-button.spec.ts`
- Run: `npm run test:elements -- src/components/navigation/menu-button/menu-button.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-menu-button`
- [x] Renders `bx-menu-button` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-menu-button`: settings

- [x] `align` (`string`, default `'start'`): what it changes; the attribute `align`, which the component writes back
- [x] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [x] `iconOnly` (`boolean`, default `false`): what it changes; the attribute `icon-only`, which the component writes back
- [ ] `items` (`DropdownMenuItem[]`, default `[]`): what it changes
- [x] `label` (`string`, default `'Menu'`): what it changes; the attribute `label`
- [x] `leadingIcon` (`IconName`, default `'menu'`): what it changes; the attribute `leading-icon`
- [x] `open` (`boolean`, default `false`): what it changes; the attribute `open`, which the component writes back
- [x] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [x] `variant` (`string`, default `'secondary'`): what it changes; the attribute `variant`, which the component writes back

### `bx-menu-button`: events

- [ ] `bx-select` (detail `{ value: string; }`): When the user chooses an item. `detail.value` is the item's `value`, or its `label` when it has no value.

### `bx-menu-button`: parts

- [x] part `divider`: A line between groups of items.
- [x] part `item`: One menu item.
- [x] part `menu`: The raised list of items.
- [x] part `trigger`: The button that opens the menu.

### `bx-menu-button`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-menu-button__icon--open`
- [ ] the classes of its parts: `__icon`, `__icon--open`
