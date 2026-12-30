## When to use

- `kind="empty"`: nothing exists yet, such as a new account with no projects. The work is done, such as an approval queue with nothing waiting. Or nothing is shared with the person yet.
- `kind="no-results"`: a search, a filter or a date range matched nothing in a table, a list or a grid of cards.
- `kind="error"`: the content of a region or a page failed to load because of the network, the server or a time limit, while the rest of the page works.
- The region is small, such as a chart or a card: set `compact`, and `bordered` when the region has no frame of its own. The charts of the library draw it this way when they have no data.

## When not to use

- The content is still loading: use `skeleton`.
- The person lacks permission: use `callout` with the type `restricted`.
- An address does not exist, or the whole service is down: use `error-page`.
- The answers of a form are wrong: use `form`, which shows a message at each field.
- An action failed and the content of the page stays: use `toast` or `alert-banner`.

## Content rules

1. The title states the fact in the words of the person: "You have no projects yet", "No approvals waiting", "We could not load the budget summary". Never "Nothing here!", "Oops", "Error" or "Something went wrong".
2. The text says why and what happens next, with real figures: "Most requests are approved within 2 business days."
3. The primary action names the thing to create: "Request a project".
4. No results: the title repeats the search text exactly as it was typed, and the text names each filter: "Environment is Production". Suggest only what can change the result, the most likely first.
5. Error: say that data is safe only when that is true. When it is unknown, say what to check: "We could not confirm that your changes were saved. Check the project list before you submit again."
6. Error: give the time with its time zone. Do not show stack traces, status codes alone, or names of servers.
7. Do not blame the person, do not say "Sorry", and use no humor and no exclamation marks.

## Accessibility

- 1.1.1 Non-text content: the icon is decoration (`aria-hidden="true"`). The title carries the meaning.
- 1.3.1 Info and relationships: it is a `section` with its title as the name. The title is a real heading, and `heading-level` sets its level. The suggestions are a real list.
- 1.4.1 Use of color: the icon and the title say that something failed, not only the color.
- 2.4.3 Focus order: after "Clear filters", move the focus to the search field. After a retry that worked, move it to the heading of the region.
- 3.3.3 Error suggestion: the suggestions say how to change the search.
- 4.1.3 Status messages: an error in a region has `role="alert"`. When an action empties a list, or a search finds nothing, the page says it once in its status region.

## Related items

- `skeleton`: the content is still loading.
- `error-page`: the whole page for an address that does not exist or a service that is down.
- `filter-bar`: the search and the filters that stay above it.
- `data-table`: shows its own empty message, which follows these content rules.
- `button`: the actions.
