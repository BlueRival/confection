## When to use

- A text search returned no items.
- One or more filters, alone or together, match no items in a table, list, or card grid.
- A date range or scope selection contains no items.

## When not to use

- The list has no items at all and no search or filter is set: use `empty-state`.
- The request failed: use `error-state`.
- The content is still loading: use `loading-state`.
- The user may not see the items: use `restricted-access-notice`.

## Content rules

1. The title repeats the `query` attribute exactly as the user typed it, inside straight double quotes: `No projects match "payroll"`. Escape the query so it cannot add markup. Truncate a query longer than 60 characters with "..." in the title.
2. The text names each filter that is set: "Environment is Production and Account is Harbor Supply Company."
3. Suggestions state fixes the user can make, in descending order of likelihood: "Check the spelling", "Remove a filter", "Search for a shorter term". Do not suggest a fix that cannot change the result.
4. The button names what it clears: "Clear filters" or "Clear search".
5. Do not blame the user, and do not use humor or exclamation marks.
6. Do not say "Sorry". Say what happened.

## Accessibility

- 1.3.1 Info and relationships: the state is a `section` labelled by its title. The suggestions are a real list. The `heading-level` attribute (1 to 6, default 2) sets the level of the title.
- 4.1.3 Status messages: the changed result is announced once through the polite status region. The state itself has no live role.
- 2.4.3 Focus order: after "Clear filters", focus moves to the search field, so the user can start again.
- 3.3.3 Error suggestion: the suggestions tell the user how to change the search.
- 1.1.1 Non-text content: the art is decoration (`aria-hidden="true"`).
- ARIA pattern: None.

## Related items

- `empty-state`: a list that has nothing in it for any search.
- `error-state`, `loading-state`: other reasons for no content.
- `data-table`: shows its own empty message, which follows these content rules.
- `text-input`, `select`: the search field and filters that stay above the state.
- `button`: the action.
