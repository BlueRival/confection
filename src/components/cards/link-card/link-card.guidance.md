## When to use

- Show 2 to 6 destinations side by side, each with a title and a short description.
- Link to guides, services, or reports from a landing page.

## When not to use

- The card holds more than one link or a button: use `card`.
- The links are plain text rows: use `link-list`.
- The link is inside a sentence: use `link`.

## Content rules

1. The title names the destination in 1 to 8 words: "Request a service project".
2. The description is 1 or 2 sentences and does not repeat the title.
3. The cue says what the reader gets: "Read the guide". Do not use "Click here".
4. A card that links to another domain always opens in a new tab: give it the `external` attribute, which adds the hidden text and the external icon. A card that links within the company opens in the same tab, as `link` says.
5. Do not put a button, a second link, or a form control inside the card.

## Accessibility

- 1.3.1 Info and relationships: the title is a real heading element. The `heading-level` setting (1 to 6, default 3) gives it the level that fits the page outline.
- 2.4.4 Link purpose: the link text is the title, which names the destination.
- 2.4.7 Focus visible: the focus ring surrounds the whole card.
- 2.5.8 Target size (minimum): the whole card is the target.
- 1.4.1 Use of color: links are underlined, and the arrow cue shows the card is a link.
- ARIA pattern: none. The cue is hidden from assistive technology because the title already names the link.

## Related items

- `card`: the shell and parts.
- `link-list`: links as rows.
- `summary-card`, `status-card`, `contact-card`: other cards with a fixed content structure.
- `icon`: the arrow and external icons.
