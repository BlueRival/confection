## When to use

- Link the 3 to 6 main sections of an application from the navigation slot of `app-header`.
- Show the current section so that users know where they are.

## When not to use

- The pages inside one section: use `side-navigation`.
- Moving between steps of a task: use `stepper`.
- Switching views of the same content on one page: use `tabs`.
- Actions: use `button`.

## Content rules

1. Name each link with the section noun, such as "Budgets". Do not start with a verb.
2. Use sentence case, at most 3 words, and no final period.
3. Use 3 to 6 links. Order them from most to least used.
4. The nav's accessible name states its purpose, such as "Primary".

## Accessibility

- 1.4.3 Contrast (minimum): text meets 4.5:1 on `color.background.surface` and on `color.background.brand`.
- 1.4.1 Use of color: the current link has an indicator border and bold text.
- 1.4.11 Non-text contrast: the on-brand indicator and focus ring meet 3:1 on the navy bar.
- 2.4.7 Focus visible: the focus ring is inside the link so that it is never clipped.
- 2.4.8 Location: `aria-current="page"` marks the current link.
- 2.5.8 Target size (minimum): links are 44 px tall in the list and 48 px in the row.
- 4.1.2 Name, role, value: the `nav` landmark has an accessible name, and the links are native `a` elements.
- ARIA pattern: none beyond the `nav` landmark and `aria-current`.

## Related items

- `app-header`: holds the navigation in its navigation slot.
- `side-navigation`: the navigation for the pages inside one section.
- `tabs`: switches views on one page.
- `breadcrumb`: shows the path to the current page.
