# global-search

- Kind: component of the group navigation
- Element: `src/components/navigation/global-search`
- Spec file: `src/components/navigation/global-search/global-search.spec.ts`
- Run: `npm run test:elements -- src/components/navigation/global-search/global-search.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-global-search`
- [x] Renders `bx-global-search` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-global-search`: settings

- [ ] `action` (`string`, default `''`): what it changes; the attribute `action`
- [ ] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [ ] `filter` (`boolean`, default `true`): what it changes; the attribute `filter`
- [ ] `label` (`string`, default `spaced('Search', values.brand.name, values.brand.serviceName)`): what it changes; the attribute `label`
- [ ] `minChars` (`number`, default `2`): what it changes; the attribute `min-chars`
- [ ] `name` (`string`, default `'q'`): what it changes; the attribute `name`
- [ ] `open` (`boolean`, default `false`): what it changes; the attribute `open`, which the component writes back
- [ ] `placeholder` (`string`, default `'Projects, budgets'`): what it changes; the attribute `placeholder`
- [ ] `showLabel` (`boolean`, default `false`): what it changes; the attribute `show-label`, which the component writes back
- [ ] `suggestions` (`SearchSuggestion[]`, default `[]`): what it changes
- [ ] `value` (`string`, default `''`): what it changes; the attribute `value`

### `bx-global-search`: events

- [ ] `bx-search` (detail `{ query: string; }`): The user sent the query. Cancelable. `detail.query` is the text. Unless canceled, the page goes to `action` with the query.
- [ ] `bx-search-input` (detail `{ query: string; }`): The query changed. `detail.query` is the text.
- [ ] `bx-search-select` (detail `{ label: string; type: string; href: string; }`): The user chose a suggestion. Cancelable. `detail` is `{ label, type, href }`. Unless canceled, the page goes to `href`.

### `bx-global-search`: parts

- [ ] part `field`: The bordered area around the input and button.
- [ ] part `form`: The search form.
- [ ] part `group`: One group of suggestions of a type.
- [ ] part `input`: The combobox input.
- [ ] part `label`: The field label.
- [ ] part `option`: One suggestion.
- [ ] part `popup`: The listbox of suggestions.
- [ ] part `submit`: The search button.

### `bx-global-search`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-global-search--open`
- [ ] the classes of its parts: `__all`, `__all-icon`, `__empty`, `__field`, `__group`, `__group-label`, `__icon`, `__input`, `__label`, `__option`, `__option-detail`, `__option-title`, `__popup`, `__submit`
- [ ] the states it styles by attribute: `aria-selected`
