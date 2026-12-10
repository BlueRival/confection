# list-page

- Kind: component of the group page
- Element: `src/components/page/list-page`
- Spec file: `src/components/page/list-page/list-page.spec.ts`
- Run: `npm run test:elements -- src/components/page/list-page/list-page.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-list-page`
- [x] Renders `bx-list-page` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-list-page`: settings

- [ ] `countText` (`string`, default `''`): what it changes; the attribute `count-text`
- [ ] `eyebrow` (`string`, default `''`): what it changes; the attribute `eyebrow`
- [ ] `filtersLabel` (`string`, default `'Filters'`): what it changes; the attribute `filters-label`
- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `headingLevel` (`number`, default `1`): what it changes; the attribute `heading-level`, which the component writes back
- [ ] `total` (`null | number`, default `null`): what it changes; the attribute `total`

### `bx-list-page`: slots

- [ ] the default slot: The results: normally a `bx-data-table` with a `bx-pagination` in its footer.
- [ ] slot `actions`: The actions of the page: a primary action, then secondary ones.
- [ ] slot `empty`: The empty state. It takes the place of the results when it has content.
- [ ] slot `filters`: The filter controls: `bx-text-input`, `bx-select`, and a `bx-button` to clear them. A control with `type="search"` grows wider.

### `bx-list-page`: parts

- [ ] part `actions`: The region of the actions.
- [ ] part `base`: The page.
- [ ] part `empty`: The region of the empty state.
- [ ] part `filters`: The region of the filters, a search landmark.
- [ ] part `header`: The page header.
- [ ] part `results`: The region that holds the count line and the results.
- [ ] part `summary`: The count line, a polite status.

### `bx-list-page`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-list-page__filter--search`
- [ ] the classes of its parts: `__actions`, `__count`, `__filter`, `__filter--search`, `__filters`, `__results`, `__summary`
