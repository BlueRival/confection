## When to use

- A request for the content of a page or region failed because of a network, server, or timeout problem.
- A region of a page failed while the rest of the page loaded, such as one card on a dashboard.
- A whole page failed to load after the portal frame loaded.

## When not to use

- The user entered invalid data in a form: use `error-summary` and `inline-validation-message`.
- A page address does not exist, the server failed, or the service is down for the whole portal: use `error-page`.
- The user lacks access: use `restricted-access-notice`.
- The request worked and returned nothing: use `empty-state` or `no-results-state`.
- A message about an action the user just took that failed and needs no layout change: use `toast` or `alert-banner`.

## Content rules

1. The title is the `heading` attribute. It says what failed, in the user's words: "We could not load the budget summary". Never "Error", "Oops", or "Something went wrong".
2. The text is the content between the tags. It says whether the user's data is safe only when that is true: "Your data is safe. Nothing was changed." Never promise safety that the team cannot verify. When unknown, say what the user can check: "We could not confirm that your changes were saved. Check the project list before you submit again."
3. The text gives 1 next step with a real figure when one exists: "Try again in a few minutes. If the problem continues, contact the Example Company support team."
4. The button reads "Try again". The help link names its target: "Check service status" or "Contact the support team".
5. The reference code follows the text "Reference code" and a time with its time zone: "Reference code 7F3K-92QD at 14:32 UTC". The code is monospaced text the user can select and copy.
6. Do not show stack traces, status codes alone, internal host names, or request bodies.
7. Do not blame the user, and do not use humor or exclamation marks.

## Accessibility

- 1.3.1 Info and relationships: the error state is a `section` labelled by its title. The title is a real heading at the right level for the page. The `heading-level` attribute (1 to 6) sets the level: 2 by default for the region variant and 1 for the page variant.
- 1.4.1 Use of color: the icon shape and the title say that this is an error. Color is not the only cue.
- 1.1.1 Non-text content: the art is decoration (`aria-hidden="true"`).
- 4.1.3 Status messages: a region error uses `role="alert"`. Recovery is announced once through the polite status region.
- 2.4.3 Focus order: after a successful retry, focus moves to the heading of the loaded region. After a failed retry, focus stays on "Try again".
- 3.3.1 Error identification: the title names the item that failed.
- ARIA pattern: Alert (WAI-ARIA Authoring Practices), used for the region variant.

## Related items

- `error-page`: the full-page version for 404, 500, and 503.
- `empty-state`, `no-results-state`, `loading-state`: other reasons for no content.
- `incident-communication`: the status entry that explains a wider failure.
- `button`, `link`: the actions.
