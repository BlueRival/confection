## When to use

- Filter a list, table, or set of cards by typing.
- Search a body of content when the context already shows that the field searches.
- Put a search field in a page header or a filter bar, where a visible label is redundant.

## When not to use

- The answer is a value, not a query: use `text-input`.
- The site search needs suggestions while a person types: use `combobox` with `allow-custom` and `auto-highlight="false"`, as the example "Site search" shows.
- The user chooses from a known list by typing: use `combobox`.

## Content rules

1. The label names what is searched: "Search projects". Do not use "Search" alone when the page has other searches.
2. A hidden label still has the full text: "Search the project list".
3. Do not use placeholder text for instructions. If the user needs a format, put it in the hint.
4. The clear button name is "Clear search".
5. Keep the field's meaning plain: it takes words. Do not require search syntax.

## Accessibility

- 1.3.1 Info and relationships: the input is a `label` target and has the native search role. The hint and error are joined by `aria-describedby`.
- 2.5.3 Label in name and 4.1.2 Name, role, value: the clear button has a name, "Clear search".
- 3.3.2 Labels or instructions: every search has a label, visible or hidden.
- 1.4.11 Non-text contrast: the border meets 3:1 against the control and the surface in both modes.
- 2.4.7 Focus visible: the focus ring meets 3:1 on the input and on the clear button.
- 2.5.8 Target size: the clear button is 32 px square.
- ARIA pattern: native `input type="search"`. The page wraps the search in a `search` landmark or `role="search"` when it is the main search of the page.

## Related items

- `text-input`: the field that this item is based on.
- `form-field`: the label, hint, and error structure.
- `combobox`: a field with suggestions, also for a site-wide search.
- `combobox`: typing to choose from a list.
- `filter-bar`: places a search input with other filters.
