## When to use

- A page belongs to a parent page and the user needs a clear way up, such as a project page below a project list.
- A step of a `multi-step-form` or a detail page opened from a list, where the user may want to return without losing their place.

## When not to use

- The site has 3 or more levels and the user needs to see where they are: use `breadcrumb`. A breadcrumb shows the back link by itself in the narrow range.
- The user moves forward and backward through a sequence of pages: use `previous-and-next-pager`.
- The action discards work, such as "Cancel": use a `button`.
- The page has no parent, such as the home page: show nothing.

## Content rules

1. The text is "Back to" followed by the name of the parent page: "Back to Projects".
2. The name is the page title of the parent, shortened to a name. It is not "Back" alone, because the destination must be clear from the link text.
3. Use sentence case. A proper name keeps its capitals: "Back to Harbor Supply Company".
4. Do not end with a period.

## Accessibility

- 2.4.4 Link purpose (in context): the text names the destination.
- 1.4.1 Use of color: the link is underlined.
- 1.4.3 Contrast (minimum): the link text meets 4.5:1 on the canvas and on a card in both modes.
- 2.4.7 Focus visible: the focus ring meets 3:1 against the surface.
- 2.5.8 Target size (minimum): the link is at least 40 px tall.
- 1.3.1 Info and relationships: the icon is decorative and has `aria-hidden="true"`.
- ARIA pattern: None.

## Related items

- `breadcrumb`: the full trail of parent pages. Its narrow range shows this link.
- `previous-and-next-pager`: moves along a sequence of sibling pages.
- `link`: the back link is a link with an icon.
- `multi-step-form`: a step above step 1 has no back link, and later steps have one.
