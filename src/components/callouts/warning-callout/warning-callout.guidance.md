## When to use

- Tell the reader about a deadline, such as an order that must be placed by a date.
- Tell the reader that an action is hard to undo, such as deleting a project.
- Tell the reader about a condition that will cause a problem later, such as a certificate that expires in 14 days.

## When not to use

- The problem has already happened and blocks progress: use `error-callout`.
- The message is a note with no risk: use `callout`.
- The message applies to the whole site: use `alert-banner`.
- The message asks the reader to confirm before an action: use a dialog.

## Content rules

1. The title is required. It names the risk or the action: "Submit by November 30, 2026".
2. The body states the consequence and the date, then the step: "Orders placed after this date are charged a late fee. Place your order in the portal."
3. Write dates in full: "November 30, 2026".
4. Use no more than 1 warning callout in a view. When there are 2 or more risks, list them in one callout.
5. The action link names the step: "Place order".

## Accessibility

- 1.4.1 Use of color: the warning icon shape and the required title give the meaning. The yellow color adds to them.
- 1.4.3 Contrast (minimum): the title and body meet 4.5:1 on `color.status.warning.background` in both modes.
- 1.4.11 Non-text contrast: the icon meets 3:1 on the callout surface.
- 4.1.3 Status messages: a warning callout on the page at load has `role="note"`. A warning callout that appears after a user action has `role="status"`. Use `role="alert"` only for a warning the reader must hear at once.
- ARIA pattern: `role="note"` or `role="status"`, with `aria-labelledby` pointing at the title.

## Related items

- `callout`: the base structure and the info, success, neutral, and brand variants.
- `error-callout`: a callout for a problem that blocks progress.
- `alert-banner`: a message for a whole page.
- `icon`: sizes the warning icon.
