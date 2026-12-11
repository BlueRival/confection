# no-results-state

- Kind: component of the group feedback
- Element: `src/components/feedback/no-results-state`
- Spec file: `src/components/feedback/no-results-state/no-results-state.spec.ts`
- Run: `npm run test:elements -- src/components/feedback/no-results-state/no-results-state.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-no-results-state`
- [x] Renders `bx-no-results-state` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-no-results-state`: settings

- [ ] `filters` (`string[]`, default `[]`): what it changes
- [x] `headingLevel` (`number`, default `2`): what it changes; the attribute `heading-level`, which the component writes back
- [x] `noun` (`string`, default `'results'`): what it changes; the attribute `noun`
- [x] `query` (`string`, default `''`): what it changes; the attribute `query`
- [ ] `searched` (`string`, default `''`): what it changes; the attribute `searched`
- [ ] `suggestions` (`string[]`, default `[]`): what it changes

### `bx-no-results-state`: events

- [ ] `clear` (detail `void`): The user selected Clear search or Clear filters. The page resets the search and the filters.

### `bx-no-results-state`: slots

- [x] slot `actions`: Extra buttons beside the Clear button.

### `bx-no-results-state`: parts

- [x] part `actions`: The actions row.
- [x] part `art`: The circle that holds the search icon.
- [x] part `base`: The no results state.
- [x] part `clear`: The Clear button.
- [x] part `query`: The query inside the title.
- [x] part `suggestions`: The list of fixes.
- [x] part `text`: The sentence that names the filters, or what was searched.
- [x] part `title`: The heading element.

### `bx-no-results-state`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] the classes of its parts: `__heading`, `__query`, `__suggestions`
