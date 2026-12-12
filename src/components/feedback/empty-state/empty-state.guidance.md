## When to use

- First use: the user has not created anything yet, such as a new account with no projects.
- Cleared: the user has finished all the work, such as an approval queue with nothing waiting.
- Nothing shared yet: the content exists but the user cannot see any of it yet.

## When not to use

- A search or filter matched nothing: use `no-results-state`, which offers to change the search.
- The content failed to load: use `error-state`.
- The content is still loading: use `loading-state`.
- The user lacks permission for the whole page: use `restricted-access-notice`.

## Content rules

1. The title is the `heading` attribute. It states the fact: "You have no service projects yet", "No approvals waiting". Never "Nothing here!" or "Oops".
2. The text is the content between the tags. It says why and what happens next, with real figures: "Most requests are approved within 2 business days."
3. The primary action names the thing to create: "Request a project".
4. Do not blame the user, and do not use humor or exclamation marks.

## Accessibility

- 1.3.1 Info and relationships: the empty state is a `section` labelled by its title, and the title is a real heading at the right level for the page. The `heading-level` attribute (1 to 6, default 2) sets the level.
- 1.1.1 Non-text content: the art is decoration (`aria-hidden="true"`); the title carries the meaning.
- 4.1.3 Status messages: when a user action empties a list (for example, approving the last request), announce the title once through the page's polite status region.
- ARIA pattern: None.

## Related items

- `no-results-state`, `error-state`, `loading-state`: other reasons for no content.
- `data-table`: shows its own empty message, which follows these content rules.
- `button`: the actions.
