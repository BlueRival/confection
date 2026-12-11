# unordered-list

- Kind: component of the group content
- Element: `src/components/content/unordered-list`
- Spec file: `src/components/content/unordered-list/unordered-list.spec.ts`
- Run: `npm run test:elements -- src/components/content/unordered-list/unordered-list.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-unordered-list`
- [x] Renders `bx-unordered-list` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-unordered-list`: settings

- [x] `nested` (`boolean`, default `false`): what it changes; the attribute `nested`, which the component writes back
- [ ] `variant` (`string`, default `'default'`): what it changes; the attribute `variant`, which the component writes back

### `bx-unordered-list`: slots

- [x] the default slot: The list items: `li` elements. An item may hold a nested `bx-unordered-list`.

### `bx-unordered-list`: parts

- [x] part `base`: The list, a `ul` element.

### `bx-unordered-list`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-unordered-list--nested`
- [x] modifier `.bx-unordered-list--plain`
- [ ] modifier `.bx-unordered-list--spaced`
- [ ] the classes of its parts: `__item`
