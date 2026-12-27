## When to use

- Mark the top edge of a web page header, a document cover, a slide, or an email header.
- Mark the top edge of a one-pager.

## When not to use

- A divider between sections: use a rule.
- A progress bar, a status indicator, or a chart element: the band colors have no status meaning.
- A second band on a surface that already has one.
- Placing the band next to the company logo so that the two read as one mark.

## Content rules

1. The band always has the brand colors, in their set order. It is never reordered, shortened, or recolored.
2. The band always spans the full width of its container and has square corners.
3. The band is a line at the edge of a surface. It is never a border around a box.
4. The band is never placed behind text.
5. A surface has one band, at its top edge.

## Accessibility

- 1.1.1 Non-text content: the band is decoration, so it carries `aria-hidden="true"` and has no text alternative.
- 1.4.1 Use of color: the band conveys no information. No surface depends on it.
- 1.4.11 Non-text contrast: not applicable, because the band is decorative.
- ARIA pattern: none.

## Related items

- `page-header-block`, `document-title-block`, `slide-title`: each places a band at its top edge.
- `site-identifier`: names the account and does not use the band.
