# filter-bar

- Kind: component of the group inputs
- Element: `src/components/inputs/filter-bar`
- Spec file: `src/components/inputs/filter-bar/filter-bar.spec.ts`
- Run: `npm run test:elements -- src/components/inputs/filter-bar/filter-bar.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-filter-bar`
- [x] Renders `bx-filter-bar` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-filter-bar`: settings

- [ ] `count` (`number | undefined`): what it changes; the attribute `count`
- [ ] `debounce` (`number`, default `0`): what it changes; the attribute `debounce`
- [ ] `noun` (`string`, default `'results'`): what it changes; the attribute `noun`
- [ ] `total` (`number | undefined`): what it changes; the attribute `total`

### `bx-filter-bar`: events

- [ ] `bx-filters-change` (detail `{ filters: FilterDetail[]; }`): When a control changes, or the user removes a tag or chooses Clear all. `detail.filters` lists the active filters as `{ name, label, value, text, search }`.

### `bx-filter-bar`: slots

- [ ] the default slot: The filter controls.
- [ ] slot `search`: The search field.

### `bx-filter-bar`: parts

- [ ] part `applied`: The list of applied filter tags.
- [ ] part `bar`: The block around the bar and what is under it.
- [ ] part `clear-all`: The Clear all button.
- [ ] part `count`: The result count.
- [ ] part `drawer`: The drawer that holds the filters on a narrow container.
- [ ] part `filters`: The filters slot, in the bar.
- [ ] part `filters-button`: The button that opens the filters on a narrow container.
- [ ] part `search`: The search slot.
- [ ] part `tag`: One applied filter tag, a button that removes the filter.

### `bx-filter-bar`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-filter-bar--wide`
- [ ] modifier `.bx-filter-bar__filters--stacked`
- [ ] the classes of its parts: `__applied`, `__count`, `__filters`, `__filters--stacked`, `__row`, `__search`, `__summary`, `__tag`, `__tag-icon`, `__tag-text`
