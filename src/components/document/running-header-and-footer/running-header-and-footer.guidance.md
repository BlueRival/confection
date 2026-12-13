## When to use

- Every page of a report or policy document after the cover.
- Every page of a PDF that readers print or file.

## When not to use

- The cover or first page title area: use `document-title-block`.
- The top and bottom of a web page: use `page-header-block` and `page-footer-block`.
- Slides: the slide master supplies the slide number and the footer.

## Content rules

1. The header has the document title at the start and the current section name at the end. Both are short: the title as written on the cover, the section name at most 6 words.
2. The footer has the classification at the start, such as "Internal", and the page number at the end.
3. The cover page has no running header or footer.
4. A row holds one line of text. Text that is longer is shortened by the author, not wrapped.

## Accessibility

- 1.3.1 Info and relationships: in HTML, the header row is a `header` element and the footer row is a `footer` element inside the page. They are not page landmarks.
- 1.4.3 Contrast (minimum): `color.text.secondary` meets 4.5:1 on `color.background.surface` in both modes.
- 1.4.4 Resize text: the rows wrap at 200 percent text and do not overflow.
- ARIA pattern: none.

## Related items

- `page-number`: the page number in the footer.
- `document-title-block`: the cover, which has no running rows.
- `page-header-block`, `page-footer-block`: the web equivalents.
