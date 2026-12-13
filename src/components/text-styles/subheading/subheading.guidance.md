## When to use

- Title a subsection inside a section, at heading level 3 or 4.
- Title a card, a panel, or a dialog.
- Title a group of related fields or links.

## When not to use

- A heading that opens a major section: use `section-heading`.
- A label for a single form field: use `label-text`.
- A heading that needs a size from another type role: use `heading`.

## Content rules

1. The subheading names the content in sentence case, with no final period: "Network connectivity".
2. The subheading is 1 to 8 words.
3. The heading level follows the outline: level 3 under a section heading, level 4 under a level 3 subheading. The appearance does not change with the level.

## Accessibility

- 1.3.1 Info and relationships and 2.4.6 Headings and labels: the subheading is a heading element at the level that fits the outline. Levels are not skipped.
- 1.4.3 Contrast (minimum): `color.text.primary` meets 4.5:1 on `color.background.canvas` and `color.background.surface` in both modes.
- 1.4.4 Resize text and 1.4.10 Reflow: the heading wraps and does not clip at 320 CSS pixels and 200 percent text.
- ARIA pattern: none.

## Related items

- `section-heading`: the heading level above.
- `heading`: sets heading level and size separately.
- `card`: its title part uses a heading at the level that fits the page.
