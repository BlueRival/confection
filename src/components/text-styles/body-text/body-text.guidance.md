## When to use

- Style paragraphs, list items, and any running text on a page or document.
- Style the text inside a card body, a callout, or a table cell that holds sentences.

## When not to use

- The first paragraph under a title: use `lead-paragraph`.
- Small text for figures, footnotes, and helper text: use `caption-text`.
- Code: use `inline-code` or `code-block`.
- Spacing between paragraphs and styles for links inside them: use `paragraph`, which uses body text.

## Content rules

1. Each sentence states one idea, and each paragraph covers one topic.
2. The most important information comes first.
3. Paragraphs are 2 to 5 sentences.

## Accessibility

- 1.3.1 Info and relationships: body text is a paragraph, list item, or table cell, so assistive technology reads it in the correct structure.
- 1.4.3 Contrast (minimum): `color.text.primary` meets 4.5:1 on `color.background.canvas` and `color.background.surface` in both modes.
- 1.4.4 Resize text and 1.4.12 Text spacing: the text reflows at 200 percent and with the WCAG text spacing overrides.
- 1.4.8 Visual presentation (AAA): lines are limited to 80 characters or fewer, and the line height is 1.5.
- ARIA pattern: none.

## Related items

- `lead-paragraph`: the larger style for the first paragraph.
- `caption-text`: the smaller style for figures.
- `paragraph`: adds spacing, link styles, and inline styles to body text.
- `unordered-list`, `ordered-list`: lists whose items use body text.
