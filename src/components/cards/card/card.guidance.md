## When to use

- Show a summary of one project, service, or account next to others of the same kind.
- Group a heading, a short description, and supporting details that belong together on a dashboard or report page.
- Show 2 to 6 destinations side by side: give each card an `href`, and a click anywhere on it opens the address.
- Hold a chart, a table, or a stat block with its title and source line.

## When not to use

- The links are plain rows of text: use `link-list`. The link is inside a sentence: use `link`.
- The card shows only one number: put a `stat-block` in it, as the example "Metric card" shows.
- The content is a message to the reader: use `callout`.
- The content is long-form text: use a page section with `section-heading`, because cards break reading flow.

## Content rules

1. The title names the subject, in sentence case, with no final period: "Example Company Services overview".
2. The eyebrow names the category or the owning account in 1 to 3 words: "Harbor Supply Company".
3. The meta line holds facts only, separated by a vertical bar: "Owner: support team | Updated October 28, 2026".
4. The body states the most important fact first. Keep it under 60 words.
5. The heading of a card with an `href` names the destination: "Request a service project". The cue says what the reader gets: "Read the guide", never "Click here".
6. A card with an `href` to another domain has the `external` attribute, which opens a new tab and says so. A card that links within the company opens in the same tab, as `link` says.
7. Keep to one button or link of its own in a card with an `href`, such as "Save for later".
8. Every image in `media` has alt text that states what the image shows, or empty alt text when it is decoration.

## Accessibility

- 1.3.1 Info and relationships: the title is a real heading element. The `heading-level` setting (1 to 6, default 3) gives it the level that fits the page outline.
- 1.4.3 Contrast (minimum) and 1.4.11 Non-text contrast: the border is decoration and carries no information; the card boundary is also given by the surface color and the heading.
- 1.4.10 Reflow: the horizontal variant stacks at the `narrow` range, so nothing scrolls sideways at 320 CSS pixels.
- 2.4.4 Link purpose: a card with an `href` is one link, and its heading is the text of that link. The cue is hidden from a screen reader, because the heading names the link already.
- 2.4.7 Focus visible: the focus ring of the link surrounds the whole card.
- 2.5.8 Target size (minimum): the whole card is the target of the link.
- 1.1.1 Non-text content: images in `media` carry alt text.
- ARIA pattern: none. Use `article` for a card that makes sense on its own, and `section` or `div` otherwise.

## Related items

- `link-list`: links as rows of text.
- `stat-block`: one figure with its change, a chart and a link, as the body of a card.
- `key-value-list`, `status`: the content of a card about a record, a contact or a service. The examples "Summary card", "Contact card" and "Status card" show them.
- `grid`: lays out several cards in columns.
