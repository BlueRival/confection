## When to use

- Name the account or program above a page title, such as "Harbor Supply Company".
- Name the category above a card title or a section heading, such as "Security" or "Case study".
- Label a featured area, such as "Featured" above a headline.

## When not to use

- A label that describes a form field: use `label-text`.
- A status or count shown as a small tag: use `tag`.
- A sentence or phrase longer than 4 words: use `lead-paragraph` or `body-text`.
- Emphasis inside running text: use `strong` inside `paragraph`.

## Content rules

1. The text names the category or owner in 1 to 4 words, in sentence case: "Harbor Supply Company". The style changes the display to uppercase, so the source text keeps its normal capitalization for screen readers and search.
2. The text has no final period.
3. An eyebrow label sits directly above the title it describes and is not separated from it by other content.

## Accessibility

- 1.3.1 Info and relationships: the eyebrow label is a paragraph or a span. It is not a heading.
- 1.4.3 Contrast (minimum): `color.text.brand` meets 4.5:1 on `color.background.canvas` and `color.background.surface` in both modes.
- 1.4.4 Resize text: the label wraps and does not clip at 200 percent text.
- ARIA pattern: none.

## Related items

- `page-title`, `section-heading`, `subheading`: the headings an eyebrow label sits above.
- `card`: its eyebrow part uses this style.
