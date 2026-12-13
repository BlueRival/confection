## When to use

- Open each major section of a page, such as "Requirements" or "Open security findings".
- Open each major section of a report or guide, at heading level 2.

## When not to use

- The title of the whole page: use `page-title`.
- The heading of a subsection, a card, or a panel: use `subheading`.
- A heading whose size and level differ from this pairing: use `heading`.

## Content rules

1. The heading names the content of the section in sentence case, with no final period: "Responsibilities".
2. The heading is 1 to 8 words. Headings in the same document use the same grammatical form.
3. A section heading is a level 2 heading. A page with a page title has no level 2 heading before it.

## Accessibility

- 1.3.1 Info and relationships and 2.4.6 Headings and labels: the section heading is a heading element at level 2. Levels are not skipped.
- 1.4.3 Contrast (minimum): `color.text.primary` meets 4.5:1 on `color.background.canvas` and `color.background.surface` in both modes.
- 1.4.4 Resize text and 1.4.10 Reflow: the heading wraps and does not clip at 320 CSS pixels and 200 percent text.
- ARIA pattern: none.

## Related items

- `page-title`: the level 1 title above the sections.
- `subheading`: the level 3 and level 4 headings inside a section.
- `heading`: sets heading level and size separately.
