## When to use

- Title a part of a page where the outline needs one level and the design needs a different size, such as a level 2 heading in the size of a title.
- Title a cover, a hero area, or a slide in one of the display sizes.
- Title any region of a page in a size that none of `page-title`, `section-heading`, or `subheading` provides.

## When not to use

- The title of a page: use `page-title`.
- The heading that opens a section: use `section-heading`.
- The title of a subsection or a card: use `subheading`.
- Text that looks like a heading but names no part of the outline: use `eyebrow-label`, `lead-paragraph`, or `label-text`.

## Content rules

1. The text names the part of the page it opens, in sentence case, with no final period.
2. The level follows the document outline: 1 level 1 heading per page, then level 2, then level 3, with no skipped levels. Choose the size afterwards, from the appearance the design needs.
3. A heading is 1 to 10 words. Headings in the same document use the same grammatical form.
4. Size alone never makes a heading. Text that is not a heading element is not a heading, whatever its size.

## Accessibility

- 1.3.1 Info and relationships and 2.4.6 Headings and labels: the heading is a real heading element from h1 to h6.
- 1.4.3 Contrast (minimum): `color.text.primary` meets 4.5:1 on `color.background.canvas` and `color.background.surface` in both modes.
- 1.4.4 Resize text and 1.4.10 Reflow: the heading wraps and does not clip at 320 CSS pixels and 200 percent text.
- ARIA pattern: none.

## Related items

- `page-title`, `section-heading`, `subheading`: text styles that fix the level and the size.
- `eyebrow-label`: the line above a heading.
- `card`: its title part is a heading at the level that fits the page.
