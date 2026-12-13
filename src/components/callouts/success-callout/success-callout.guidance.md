## When to use

- Confirm that a request, order, or change was received, such as a project request.
- Tell the reader that a long task finished and give the next step.

## When not to use

- The message is a short pop-up that disappears: use `toast`.
- The message is a note with no completed action: use `callout`.
- The page is a full confirmation page: use `confirmation-page`.
- The message applies to the whole site: use `alert-banner`.

## Content rules

1. The title states the completed action in the past tense: "Order placed", "Request received".
2. The body states the date or time and the next step: "A confirmation was sent to your email address."
3. Write dates in full: "October 30, 2026".
4. Use one success callout in a view.
5. Remove it when the reader starts a new task.

## Accessibility

- 1.4.1 Use of color: the success icon shape and the title give the meaning. The green color adds to them.
- 1.4.3 Contrast (minimum): title and body meet 4.5:1 on `color.status.success.background` in both modes.
- 1.4.11 Non-text contrast: the icon meets 3:1.
- 4.1.3 Status messages: the callout has `role="status"` when it appears after an action. Use `role="note"` when it is on the page at load.
- ARIA pattern: `role="status"` or `role="note"`, with `aria-labelledby` pointing at the title.

## Related items

- `callout`: the base structure. Its `cf-callout--success` variant sets the same tone; this item is the sibling form of `warning-callout` and `error-callout`.
- `warning-callout`, `error-callout`: the other status callouts.
- `toast`: a temporary confirmation.
- `icon`: sizes the success icon.
