## When to use

- A list or `data-table` holds more than 20 records, such as service projects, budgets, security findings, or approvals.
- Users look for one record by name, or for every record that shares a property such as an account, an environment, or a status.
- The same list must be shareable: a user sends a colleague the address of a filtered view.

## When not to use

- The list has 20 records or fewer: show all of them and let the user sort. Add search only when users ask for it.
- The user needs to find a page or a service anywhere in the site: use the site search in `app-header`.
- The user needs a result for one question, such as a project by its exact id: use a lookup field in a form.
- The filters change the meaning of a chart or a report period: use `date-range-picker` for the period and this component for the rest.

## Content rules

1. The search label names what is searched: "Search projects". Its placeholder gives examples: "Project name".
2. A filter label is a noun: "Account", "Environment", "Status". The option for no filter is "All accounts", "All environments".
3. The count uses digits and the plural noun: "12 of 36 projects". With no filter it reads "36 projects". With 1 match it reads "1 of 36 projects".
4. The no-results message says what happened and what to do: "No projects match your search and filters. Clear all to see all 36 projects."
5. An applied tag reads "Filter name: value". Its accessible name is "Remove filter: Environment: Production".
6. The Filters button reads "Filters", and "Filters (2)" with 2 tags shown. The component counts every applied tag, the search tag (the key `q`) included.
7. The short texts are attributes: `search-label`, `search-placeholder`, `count-text`, and `done-label`. The filters go in the `filters` slot and the results in the default slot.

## Accessibility

- 1.3.1 Info and relationships: the search is a `search` landmark. The filters are labelled controls. The applied tags are a list.
- 1.4.1 Use of color: an applied tag shows its filter name and value as text, with a close icon.
- 2.1.1 Keyboard: every filter, tag, and button works with the keyboard.
- 2.4.3 Focus order: the order follows the visual order. Removing a tag moves focus to the next tag, or to the search field when no tag is left.
- 2.5.8 Target size (minimum): tags and buttons are at least 24 by 24 px.
- 3.2.2 On input: changing a filter updates the results in place. It does not move focus or navigate.
- 4.1.2 Name, role, value: the Filters button sets `aria-expanded` and `aria-controls`.
- 4.1.3 Status messages: the count is announced politely after each change.
- The component draws no heading, so it has no `heading-level`.
- ARIA pattern: Disclosure for the panel (WAI-ARIA Authoring Practices). Search landmark for the search region.

## Related items

- `data-table`: holds the results and its toolbar slot holds the search and filters.
- `text-input`, `select`: the controls.
- `no-results-state`: the message when nothing matches.
- `date-range-picker`: the period filter of reports.
