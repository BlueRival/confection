## When to use

- Place 1 skip link as the first focusable element of every page that has a header or navigation before the main content.
- Point it at the `main` element of the page.

## When not to use

- Moving between sections inside the page content: use `link` with an in-page anchor.
- Opening a menu or a panel: use `button`.
- A page with no repeated blocks before the content, such as a single-purpose sign-in page: omit the skip link.

## Content rules

1. The text is exactly "Skip to main content".
2. Use sentence case and no final period.
3. Do not add a second skip link for each block. Add one only when a page has a long block of controls before the content that users reach often, and name that block in the link text.

## Accessibility

- 2.4.1 Bypass blocks: the link is the mechanism that lets keyboard users skip the repeated blocks.
- 2.4.7 Focus visible: the link is visible when focused, with a ring that meets 3:1 against the navy surface.
- 1.4.3 Contrast (minimum): `color.text.on-brand` on `color.background.brand` meets 4.5:1 in both modes.
- 2.5.8 Target size (minimum): the link is 48 px tall.
- 4.1.2 Name, role, value: the native `a` element gives the role and the visible text gives the name.
- ARIA pattern: none.

## Related items

- `app-header`: the skip link comes before it.
- `link`: an in-page anchor inside the content.
- `primary-navigation`: the repeated block that the skip link bypasses.
