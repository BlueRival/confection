## When to use

- Title a web page, a report, or a guide. Each page has one page title, at heading level 1.
- Title a document in a medium that has a title style.

## When not to use

- A heading that opens a section of a page: use `section-heading`.
- A heading for a card or a subsection: use `subheading`.
- A larger title for a cover or a hero area: use `heading` with the display sizes.
- A heading that needs a level other than 1 with this size: use `heading`, which sets level and size separately.

## Content rules

1. The title names the subject of the page in sentence case, with no final period: "Greenfield landing zone status".
2. A page has exactly 1 page title.
3. The title is 2 to 10 words. A longer title belongs in `lead-paragraph`.
4. An `eyebrow-label` may sit above the title to name the account or program.

## Accessibility

- 1.3.1 Info and relationships and 2.4.6 Headings and labels: the page title is a level 1 heading element.
- 1.4.3 Contrast (minimum): `color.text.primary` meets 4.5:1 on `color.background.canvas` and `color.background.surface` in both modes.
- 1.4.4 Resize text and 1.4.10 Reflow: the title wraps and does not clip at 320 CSS pixels and 200 percent text.
- ARIA pattern: none.

## Related items

- `eyebrow-label`: the line above a page title.
- `lead-paragraph`: the paragraph under a page title.
- `heading`: sets heading level and size separately.
- `section-heading`, `subheading`: the next levels of the outline.
