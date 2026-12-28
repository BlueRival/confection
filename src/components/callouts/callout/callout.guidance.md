## When to use

- Give the reader a note that belongs with the nearby text, such as a prerequisite or a clarification.
- Confirm that a step finished, or state a plain fact the reader should not miss.
- Highlight a point of orientation, such as a change in the billing year.

## When not to use

- The message warns of a risk or a required action: use `warning-callout`.
- The message reports a problem that blocks progress: use `error-callout`.
- The message applies to the whole page or site: use `alert-banner`.
- The message is a key finding of a report: use `key-insight-box`.
- The message is a long explanation: write it as body text under a heading.

## Content rules

1. The title states the message in sentence case with no final period: "Your billing year has changed".
2. The body gives the most important fact first and runs no longer than 60 words.
3. Do not stack more than 2 callouts in a row. Move extra messages into the page text.
4. Actions use verbs: "Review the new deadline".
5. Do not use a callout for decoration. Each callout carries a message the reader needs.

## Accessibility

- 1.4.1 Use of color: the icon and the title text give the meaning. The color adds to them.
- 1.4.3 Contrast (minimum): the title, the body, and links meet 4.5:1 on the callout surface in both modes.
- 1.4.11 Non-text contrast: the icon meets 3:1 on the callout surface.
- 1.1.1 Non-text content: the icon is decoration (`aria-hidden="true"`) because the title or the body states the meaning.
- 4.1.3 Status messages: a callout that is part of the page when it loads has `role="note"`. Do not use `role="alert"` or `aria-live` for a callout that is on the page at load. A callout that appears after a user action uses `warning-callout` or `error-callout`, or follows the `alert-banner` rules.
- ARIA pattern: `role="note"` on the block. Give the block `aria-labelledby` that points at the title when it has one.

## Related items

- `warning-callout`, `error-callout`: callouts for risks and blocking problems.
- `alert-banner`: a message for a whole page.
- `key-insight-box`: a key finding in a report.
- `form`: checks the answers and lists the problems at the top of a form.
- `icon`: sizes the callout icon.
