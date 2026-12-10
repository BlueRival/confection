# search-results-page

- Kind: component of the group page
- Element: `src/components/page/search-results-page`
- Spec file: `src/components/page/search-results-page/search-results-page.spec.ts`
- Run: `npm run test:elements -- src/components/page/search-results-page/search-results-page.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-search-results-page`, `bx-search-result`
- [x] Renders `bx-search-results-page` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-search-results-page`: settings

- [ ] `countText` (`string`, default `''`): what it changes; the attribute `count-text`
- [ ] `eyebrow` (`string`, default `''`): what it changes; the attribute `eyebrow`
- [ ] `filterLabel` (`string`, default `'Filter by type'`): what it changes; the attribute `filter-label`
- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `headingLevel` (`number`, default `1`): what it changes; the attribute `heading-level`, which the component writes back
- [ ] `noResultsHeading` (`string`, default `''`): what it changes; the attribute `no-results-heading`
- [ ] `noResultsText` (`string`, default `''`): what it changes; the attribute `no-results-text`
- [ ] `query` (`string`, default `''`): what it changes; the attribute `query`
- [ ] `searchLabel` (`string`, default `'Search'`): what it changes; the attribute `search-label`
- [ ] `selectLabel` (`string`, default `'Show'`): what it changes; the attribute `select-label`
- [ ] `start` (`number`, default `1`): what it changes; the attribute `start`
- [ ] `type` (`string`, default `'all'`): what it changes; the attribute `type`, which the component writes back
- [ ] `types` (`SearchType[]`, default `[]`): what it changes

### `bx-search-results-page`: events

- [ ] `bx-filter` (detail `{ type: string; }`): The reader chose a type. `detail.type` is its value.
- [ ] `bx-search` (detail `{ query: string; }`): The reader submitted the search field, with the button or with Enter. `detail.query` is the text.

### `bx-search-results-page`: slots

- [ ] the default slot: The results, as `bx-search-result` tags.
- [ ] slot `empty`: The guidance for a search that found nothing. When it has content, the page draws the empty state around it and does not draw the filter, the list, or the pagination.
- [ ] slot `pagination`: The pagination for the results. It is not drawn when the page has no results.

### `bx-search-results-page`: parts

- [ ] part `base`: The page.
- [ ] part `count`: The status line with the number of results.
- [ ] part `field`: The region that holds the search field.
- [ ] part `filter-select`: The region of the type select, drawn below the wide range.
- [ ] part `filters`: The region of the type radio group, drawn from the wide range.
- [ ] part `guidance`: The region that holds the guidance.
- [ ] part `header`: The page header with the eyebrow and the title.
- [ ] part `layout`: The grid of the filter and the results.
- [ ] part `list`: The ordered list of results.
- [ ] part `match`: A marked query word.
- [ ] part `no-results`: The empty state.
- [ ] part `pagination`: The region of the pagination.
- [ ] part `path`: The path of a result.
- [ ] part `result`: One result.
- [ ] part `results`: The region of the count and the list.
- [ ] part `search`: The search form.
- [ ] part `snippet`: The snippet of a result.
- [ ] part `title`: The title of a result, a heading that holds the link.

### `bx-search-results-page`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### `bx-search-result`: settings

- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `href` (`string`, default `''`): what it changes; the attribute `href`
- [ ] `path` (`string`, default `''`): what it changes; the attribute `path`
- [ ] `snippet` (`string`, default `''`): what it changes; the attribute `snippet`
- [ ] `type` (`string`, default `''`): what it changes; the attribute `type`

### `bx-search-result`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-search-results-page__results--full`
- [ ] the classes of its parts: `__count`, `__field`, `__filter-select`, `__filters`, `__filters-legend`, `__guidance`, `__layout`, `__list`, `__match`, `__path`, `__result`, `__results`, `__results--full`, `__search`, `__snippet`, `__title`
