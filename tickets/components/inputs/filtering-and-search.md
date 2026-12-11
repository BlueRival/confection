# filtering-and-search

- Kind: component of the group inputs
- Element: `src/components/inputs/filtering-and-search`
- Spec file: `src/components/inputs/filtering-and-search/filtering-and-search.spec.ts`
- Run: `npm run test:elements -- src/components/inputs/filtering-and-search/filtering-and-search.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-filtering-and-search`
- [x] Renders `bx-filtering-and-search` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-filtering-and-search`: settings

- [ ] `applied` (`AppliedFilter[]`, default `[]`): what it changes
- [x] `countText` (`string`, default `''`): what it changes; the attribute `count-text`
- [x] `doneLabel` (`string`, default `'Close filters'`): what it changes; the attribute `done-label`
- [x] `open` (`boolean`, default `false`): what it changes; the attribute `open`, which the component writes back
- [ ] `q` (`string`, default `''`): what it changes; the attribute `q`
- [ ] `searchLabel` (`string`, default `'Search'`): what it changes; the attribute `search-label`
- [ ] `searchPlaceholder` (`string`, default `''`): what it changes; the attribute `search-placeholder`

### `bx-filtering-and-search`: events

- [ ] `bx-clear-all` (detail `never | string`): When the user chooses Clear all.
- [ ] `bx-filter-remove` (detail `{ key: string; }`): When the user removes an applied tag. `detail.key` is the key of the tag.
- [ ] `bx-search-change` (detail `{ value: string; }`): On each change of the search text. `detail.value` is the text.

### `bx-filtering-and-search`: methods

- [ ] `focusSearch() => Promise<void>`: Moves focus to the search field.

### `bx-filtering-and-search`: slots

- [x] the default slot: The results: a `bx-data-table` or another list.
- [x] slot `filters`: The filter controls, such as `bx-select`. Not drawn when empty.

### `bx-filtering-and-search`: parts

- [x] part `applied`: The list of applied filter tags.
- [x] part `base`: The block around the bar, the applied tags, the count, and the results.
- [x] part `clear-all`: The Clear all button.
- [x] part `count`: The result count.
- [x] part `done`: The button in the panel that closes it.
- [x] part `filters-button`: The button that opens and closes the panel on a narrow container.
- [x] part `panel`: The region that holds the filters.
- [x] part `results`: The region that holds the default slot.
- [x] part `search`: The row that holds the search field and the Filters button.
- [x] part `tag`: One applied filter tag, a button that removes the filter.

### `bx-filtering-and-search`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-filtering-and-search--open`
- [ ] the classes of its parts: `__applied`, `__bar`, `__count`, `__filter`, `__filters`, `__filters-button`, `__panel`, `__panel-done`, `__results`, `__search`, `__search-field`, `__tag`, `__tag-icon`, `__tag-label`
