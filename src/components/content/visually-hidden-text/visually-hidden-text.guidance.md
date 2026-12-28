## When to use

- Give the text form of a meaning that the screen shows with a mark, such as "Increase of" before a delta.
- Add context that sighted readers get from the layout, such as "for Harbor Supply Company" after a repeated "View details" link.
- Give an email the line that an inbox shows beside its subject: `cf-visually-hidden-text--inbox` on the first element of the body. `renderEmail` of `confection/email` adds this line by itself, from `preheader`.

## When not to use

- Text that everyone needs: show it.
- An accessible name for a control that has a visible label: use the label.
- Text that opens and closes: use `disclosure`. Nothing makes hidden text visible.

## Content rules

1. The hidden text reads as part of the visible sentence around it. Include the spaces it needs.
2. The line for the inbox is a sentence of 40 to 90 characters that adds one fact to the subject. It holds no link and nothing private.

## Accessibility

- 1.1.1 Non-text content and 1.4.1 Use of color: supplies the text form of a visual cue.
- An element with this class that takes the focus itself, such as a skip link, is visible while it has the focus.
- With `--inbox` a screen reader says the text in the list of messages only, and not in the open email.
- ARIA pattern: none. Do not use `aria-hidden` on this element.

## Related items

- `stat-block`, `delta-indicator`.
- The example "Emails": whole emails, each with its line for the inbox.
