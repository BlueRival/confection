## When to use

- Show the position of a page in a report, in the footer of each page.
- Place it in the end slot of `running-header-and-footer`.

## When not to use

- Moving between pages of a web list or search result: use a pagination component.
- Slide numbers on a slide: the slide master supplies them.

## Content rules

1. The full form is "Page 3 of 12": the word, the number, the word "of", and the total.
2. The short form is the number alone, such as "3".
3. The cover page has no number. Numbering starts at 1 on the first page after the cover, or on the cover when the document has no cover.

## Accessibility

- 1.3.1 Info and relationships: the full form is plain text that reads as a sentence.
- 1.4.3 Contrast (minimum): `color.text.secondary` meets 4.5:1 on `color.background.surface` in both modes.
- ARIA pattern: none.

## Related items

- `running-header-and-footer`: holds the page number in its footer.
- `document-title-block`: the cover page, which carries no number.
