# pagination

- Kind: component of the group navigation
- Element: `src/components/navigation/pagination`
- Spec file: `src/components/navigation/pagination/pagination.spec.ts`
- Run: `npm run test:elements -- src/components/navigation/pagination/pagination.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-pagination`
- [x] Renders `bx-pagination` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-pagination`: settings

- [ ] `current` (`number`, default `1`): what it changes; the attribute `current`
- [x] `hrefTemplate` (`string | undefined`): what it changes; the attribute `href-template`
- [x] `label` (`string`, default `'Pagination'`): what it changes; the attribute `label`
- [ ] `noun` (`string`, default `'results'`): what it changes; the attribute `noun`
- [x] `page` (`number`, default `1`): what it changes; the attribute `page`, which the component writes back
- [ ] `pageSize` (`number | undefined`): what it changes; the attribute `page-size`
- [ ] `pageSizeOptions` (`number[] | string | undefined`): what it changes; the attribute `page-size-options`
- [ ] `pages` (`number`, default `1`): what it changes; the attribute `pages`
- [ ] `totalItems` (`number | undefined`): what it changes; the attribute `total-items`
- [x] `totalPages` (`number | undefined`): what it changes; the attribute `total-pages`

### `bx-pagination`: events

- [ ] `bx-page-change` (detail `{ page: number; }`): When the user selects a page in button mode. `detail.page` is the new page, starting at 1.
- [ ] `bx-page-size-change` (detail `{ pageSize: number; page: number; }`): When the user picks a page size. `detail.pageSize` is the new size and `detail.page` is the page that keeps the first visible item in view.

### `bx-pagination`: parts

- [x] part `current`: The current page control.
- [x] part `ellipsis`: The "..." where pages are left out.
- [x] part `nav`: The navigation landmark.
- [x] part `next`: The next page control.
- [x] part `page`: A page number control.
- [x] part `page-size`: The page size select.
- [x] part `previous`: The previous page control.
- [x] part `status`: The "Page 3 of 12" text of the narrow range.
- [x] part `summary`: The "Showing 21 to 40 of 236 results" text.

### `bx-pagination`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-pagination__item--ellipsis`
- [x] modifier `.bx-pagination__item--page`
- [x] modifier `.bx-pagination__item--status`
- [x] the classes of its parts: `__bar`, `__control`, `__ellipsis`, `__icon`, `__info`, `__item`, `__item--ellipsis`, `__item--page`, `__item--status`, `__list`, `__nav`, `__page`, `__page-size`, `__page-size-label`, `__select`, `__select-wrapper`, `__summary`
- [ ] the states it styles by attribute: `aria-current`, `aria-disabled`
