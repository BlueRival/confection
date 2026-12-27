## When to use

- Separate two topics that sit in the same section and have no heading between them.
- Separate items beside each other in a row, such as figures or links, with the vertical line.
- Mark the top edge of a page header, a document cover, a slide or an email with the brand line.

## When not to use

- The start of a new section: use `section-heading` and spacing from `stack`.
- A line between rows of a table or list: use the border of that item.
- Spacing only: use `stack`, `cluster`, or the space scale.
- A progress bar, a status or a part of a chart in the brand colors: the brand line has no such meaning.

## Content rules

1. A divider holds no text, and no text stands on it.
2. Add `cf-divider--vertical` for an upright line. It stands in a row, such as a `cluster`, and is as high as the row.
3. Choose one look: the subtle line, `cf-divider--strong`, or `cf-divider--brand`. The brand line can be thicker with `cf-divider--thick`.
4. A surface has one brand line, at an edge. It is never a border around a box, and never stands beside the company logo so that the two read as one mark.
5. The brand line keeps the brand colors in their order.

## Accessibility

- 1.3.1 Info and relationships: a line that separates content is an `hr` element, which assistive technology announces as a separator. An upright one has `aria-orientation="vertical"` too.
- 1.1.1 Non-text content: a line that is only decoration, such as the brand line at the top of a page, is a `div` with `aria-hidden="true"`.
- 1.4.1 Use of color: the brand line conveys no information.
- 1.4.11 Non-text contrast: a divider that conveys a break between topics uses the strong look, whose line meets 3:1 on `color.background.canvas` in both modes. The subtle look is decoration, and the content around it keeps its meaning without the line.
- ARIA pattern: separator, from the `hr` element.

## Related items

- `stack`: spaces blocks without a line.
- `cluster`: the row that a vertical line stands in.
- `section-heading`: opens a new section.
- `page-header-block`, `document-title-block`, `slide-title`: each has the brand line at its top edge.
