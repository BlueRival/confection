## When to use

- Show a summary of one project, service, or account next to others of the same kind.
- Group a heading, a short description, and supporting details that belong together on a dashboard or report page.
- Hold a chart, a table, or a stat block with its title and source line.

## When not to use

- The whole surface is one link: use `link-card`.
- The card shows only one number: use `metric-card`.
- The content is a message to the reader: use `callout`.
- The content is long-form text: use a page section with `section-heading`, because cards break reading flow.

## Content rules

1. The title names the subject, in sentence case, with no final period: "Example Company Services overview".
2. The eyebrow names the category or the owning account in 1 to 3 words: "Harbor Supply Company".
3. The meta line holds facts only, separated by a vertical bar: "Owner: support team | Updated October 28, 2026".
4. The body states the most important fact first. Keep it under 60 words.
5. Every image in `media` has alt text that states what the image shows, or empty alt text when it is decoration.

## Accessibility

- 1.3.1 Info and relationships: the title is a real heading element. The `heading-level` setting (1 to 6, default 3) gives it the level that fits the page outline.
- 1.4.3 Contrast (minimum) and 1.4.11 Non-text contrast: the border is decoration and carries no information; the card boundary is also given by the surface color and the heading.
- 1.4.10 Reflow: the horizontal variant stacks at the `narrow` range, so nothing scrolls sideways at 320 CSS pixels.
- 1.1.1 Non-text content: images in `media` carry alt text.
- ARIA pattern: none. Use `article` for a card that makes sense on its own, and `section` or `div` otherwise.

## Related items

- `link-card`: a card whose whole surface is one link.
- `metric-card`: a card that holds one stat block and an optional chart.
- `summary-card`, `status-card`, `contact-card`: cards with a fixed content structure.
- `grid`: lays out several cards in columns.
