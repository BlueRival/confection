# user-menu

- Kind: component of the group navigation
- Element: `src/components/navigation/user-menu`
- Spec file: `src/components/navigation/user-menu/user-menu.spec.ts`
- Run: `npm run test:elements -- src/components/navigation/user-menu/user-menu.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-user-menu`
- [x] Renders `bx-user-menu` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-user-menu`: settings

- [x] `account` (`string`, default `''`): what it changes; the attribute `account`
- [x] `align` (`string`, default `'end'`): what it changes; the attribute `align`, which the component writes back
- [x] `avatarOnly` (`boolean`, default `false`): what it changes; the attribute `avatar-only`, which the component writes back
- [x] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [x] `iconOnly` (`boolean`, default `false`): what it changes; the attribute `icon-only`, which the component writes back
- [ ] `items` (`DropdownMenuItem[]`, default `[ { label: 'Settings', value: 'settings' }, { label: 'Sign out', value: 'sign-out', divider: true }, ]`): what it changes
- [x] `label` (`string`, default `'Actions'`): what it changes; the attribute `label`
- [x] `name` (`string`, default `''`): what it changes; the attribute `name`
- [x] `open` (`boolean`, default `false`): what it changes; the attribute `open`, which the component writes back
- [x] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [x] `variant` (`string`, default `'tertiary'`): what it changes; the attribute `variant`, which the component writes back

### `bx-user-menu`: events

- [ ] `bx-select` (detail `{ value: string; }`): When the user chooses an item. `detail.value` is the item's `value`, or its `label` when it has no value.

### `bx-user-menu`: parts

- [x] part `avatar`: The circle with the initials.
- [x] part `divider`: A line between groups of items.
- [x] part `identity`: The name and account at the top of the menu.
- [x] part `item`: One menu item.
- [x] part `menu`: The list of items.
- [x] part `trigger`: The button that opens the menu.

### `bx-user-menu`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] the classes of its parts: `__avatar`, `__identity`, `__identity-account`, `__identity-name`, `__name`, `__panel`
