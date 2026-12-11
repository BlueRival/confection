# card-collection

- Kind: component of the group data-display
- Element: `src/components/data-display/card-collection`
- Spec file: `src/components/data-display/card-collection/card-collection.spec.ts`
- Run: `npm run test:elements -- src/components/data-display/card-collection/card-collection.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-card-collection`
- [x] Renders `bx-card-collection` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-card-collection`: settings

- [ ] `cards` (`CollectionCard[]`, default `[]`): what it changes
- [ ] `emptyMessage` (`string`, default `'Nothing to show.'`): what it changes; the attribute `empty-message`
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [x] `noun` (`string`, default `'items'`): what it changes; the attribute `noun`
- [ ] `nounSingular` (`string`, default `''`): what it changes; the attribute `noun-singular`
- [x] `serverSide` (`boolean`, default `false`): what it changes; the attribute `server-side`, which the component writes back
- [x] `sort` (`string`, default `''`): what it changes; the attribute `sort`, which the component writes back
- [ ] `sortOptions` (`SortOption[]`, default `[]`): what it changes

### `bx-card-collection`: events

- [ ] `bx-sort` (detail `{ value: string; key: string | undefined; direction: string | undefined; }`): The user chose a sort option. `detail` is `{ value, key, direction }`.

### `bx-card-collection`: parts

- [x] part `card`: One card.
- [x] part `count`: The count of cards.
- [x] part `empty`: The message shown when there are no cards.
- [x] part `header`: The row with the count and the sort control.
- [x] part `link`: The title link of a card.
- [x] part `list`: The list of cards.
- [x] part `sort`: The sort select.

### `bx-card-collection`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] the classes of its parts: `__card`, `__count`, `__empty`, `__header`, `__item`, `__link`, `__list`, `__sort`, `__sort-field`, `__sort-label`
