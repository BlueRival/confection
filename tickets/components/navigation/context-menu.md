# context-menu

- Kind: component of the group navigation
- Element: `src/components/navigation/context-menu`
- Spec file: `src/components/navigation/context-menu/context-menu.spec.ts`
- Run: `npm run test:elements -- src/components/navigation/context-menu/context-menu.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-context-menu`
- [x] Renders `bx-context-menu` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-context-menu`: settings

- [ ] `items` (`DropdownMenuItem[]`, default `[]`): what it changes
- [x] `label` (`string`, default `'Actions'`): what it changes; the attribute `label`
- [x] `open` (`boolean`, default `false`): what it changes; the attribute `open`, which the component writes back

### `bx-context-menu`: events

- [ ] `bx-context-open` (detail `{ context: string; }`): Before the menu opens. Cancelable. `detail.context` is the `data-context` value of the target.
- [ ] `bx-select` (detail `{ value: string; context: string; }`): The user chose an item. `detail.value` is the item's value and `detail.context` is the context.

### `bx-context-menu`: slots

- [x] the default slot: The content whose rows or items open the menu.

### `bx-context-menu`: parts

- [x] part `divider`: A line between groups of items.
- [x] part `item`: One menu item.
- [x] part `menu`: The raised list of items.

### `bx-context-menu`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] the classes of its parts: `__menu`
