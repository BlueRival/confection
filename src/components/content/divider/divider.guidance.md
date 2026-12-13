## When to use

- Separate two topics that sit in the same section and have no heading between them.
- Mark a thematic break between blocks, such as between the body of a page and its related links.

## When not to use

- The start of a new section: use `section-heading` and spacing from `stack`.
- A line between rows of a table or list: use the border of that item.
- Spacing only: use `stack`, `cluster`, or the space scale.

## Content rules

None. A divider holds no text.

## Accessibility

- 1.3.1 Info and relationships: the divider is an `hr` element, which assistive technology announces as a separator. A divider that is only decoration uses `role="presentation"` in markup.
- 1.4.11 Non-text contrast: a divider that conveys a break between topics uses the strong variant, whose line meets 3:1 on `color.background.canvas` in both modes. The subtle variant is decoration, and the content around it keeps its meaning without the line.
- ARIA pattern: none.

## Related items

- `stack`: spaces blocks without a line.
- `section-heading`: opens a new section.
