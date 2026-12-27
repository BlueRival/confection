## When to use

- Mark a status, a type of content, or an action next to a text label.
- Add a symbol inside a button, a link, a callout, or a badge.

## When not to use

- The icon is the only content of a control: use `button` with `show="icon"`, which names the action.
- The symbol is a logo, seal, or emblem: use the logo items.
- The symbol is a diagram node: use the diagram icon set.
- The icon would be the only way to tell the reader something: add a text label.

## Content rules

1. Use one icon for one meaning in the whole system.
2. A decorative icon has `aria-hidden="true"` and `focusable="false"` on an `svg`, or `aria-hidden="true"` on the empty element of the class form.
3. A meaningful icon with no text label next to it has `role="img"` and an accessible name from `aria-label` or a `title`: "Warning". The empty element of the class form takes `role="img"` and `aria-label`.
4. Do not combine an icon with the company logo.
5. Do not use a filled icon except to show a selected state of the same icon.

## Accessibility

- 1.1.1 Non-text content: a meaningful icon has a text alternative, and a decorative icon is hidden.
- 1.4.1 Use of color: a status color never stands alone. A label or the icon shape tells the status.
- 1.4.11 Non-text contrast: an icon that conveys information meets 3:1 on its background in both modes.
- 2.5.8 Target size (minimum): an icon in a control sits inside a target of at least 24 by 24 CSS pixels.
- ARIA pattern: none for decorative icons. `role="img"` with a label for meaningful icons.

## Related items

- `button`: with `show="icon"`, a control whose only content is an icon.
- `badge`: a status label that can hold an icon.
- `callout`: uses the large size.
