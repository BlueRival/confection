# ordered-list

- Kind: component of the group content
- Element: `src/components/content/ordered-list`
- Spec file: `src/components/content/ordered-list/ordered-list.spec.ts`
- Run: `npm run test:elements -- src/components/content/ordered-list/ordered-list.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-ordered-list`
- [x] Renders `bx-ordered-list` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-ordered-list`: settings

- [ ] `nested` (`boolean`, default `false`): what it changes; the attribute `nested`, which the component writes back
- [ ] `variant` (`string`, default `'default'`): what it changes; the attribute `variant`, which the component writes back

### `bx-ordered-list`: slots

- [ ] the default slot: The list items: `li` elements. An item may hold a nested `bx-ordered-list`.

### `bx-ordered-list`: parts

- [ ] part `base`: The list, an `ol` element.

### `bx-ordered-list`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-ordered-list--nested`
- [ ] modifier `.bx-ordered-list--plain`
- [ ] modifier `.bx-ordered-list--spaced`
- [ ] the classes of its parts: `__item`
