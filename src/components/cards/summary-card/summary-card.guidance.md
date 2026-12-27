## When to use

- Show the main facts about one project, workload, or account, such as owner, environment, and renewal date.
- Show several subjects of the same kind side by side, each with the same labels in the same order.
- Offer a path to the full record from a dashboard or an index page.

## When not to use

- The card shows one number with a trend: use `metric-card`.
- The facts do not fit in 6 label and value rows: use `table` or a page section.
- The whole surface is one link: use `card` with `href`.
- The content is a message to the reader: use `callout`.

## Content rules

1. Every card in a group uses the same labels in the same order.
2. The label is a noun phrase in sentence case with no colon: "Owner", "Environment", "Renewal date".
3. The value is plain text of 1 to 6 words. Write dates as "October 28, 2026".
4. The link text names the destination: "View details". Do not repeat the card title in the link text. Give the link an accessible name with the title when several cards sit on one page.
5. Do not use the value to carry a status by color. Write the status word, such as "Active" or "Retiring".

## Accessibility

- 1.3.1 Info and relationships: the title is a real heading element. The `heading-level` setting (1 to 6, default 3) gives it the level that fits the page outline.
- 1.3.1 Info and relationships: the rows are a description list (`dl`, `dt`, `dd`), so each label is tied to its value.
- 2.4.4 Link purpose (in context): the link text and the card title together name the destination. Add a visually hidden suffix with the title when the page has several "View details" links.
- 1.4.3 Contrast (minimum): label, value, and link meet 4.5:1 on the card surface in both modes.
- 1.4.10 Reflow: rows stack at the `narrow` range, so long values wrap without sideways scrolling at 320 CSS pixels.
- 2.5.8 Target size (minimum): the link is at least 24 by 24 CSS pixels.
- ARIA pattern: none. The title is a real heading at the level that fits the page outline.

## Related items

- `card`: the shell. The summary card draws the same shell.
- `metric-card`: a card around one number.
- `key-value-list`: label and value rows outside a card.
- `grid`: lays out several summary cards.
