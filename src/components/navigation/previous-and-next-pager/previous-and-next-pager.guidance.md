## When to use

- A guide or document is split across pages that are read in order, such as the chapters of the landing zone guide.
- A user finishes a page and the most likely next action is to read the next page.

## When not to use

- The pages are results of a search or rows of a list with a known total: use `pagination`.
- The user completes a form step by step: use `multi-step-form` with Back and Continue buttons.
- The pages are peers that can be read in any order: use `side-navigation` or `tabs`.
- The only link is to the parent page: use `link` with `arrow="start"`.

## Content rules

1. The direction label is "Previous" or "Next". Do not add "page".
2. The title is the exact title of the target page, in sentence case.
3. Do not add the position, such as "2 of 8". A page that needs the position uses `stepper`.
4. Name the nav by what it moves through: "Landing zone guide pages".

## Accessibility

- 1.3.1 Info and relationships: the pager is a `nav` with an accessible name.
- 2.4.4 Link purpose (in context): each link's text holds the direction and the page title.
- 1.4.1 Use of color: the title is underlined and each link has a border and an arrow.
- 1.4.3 Contrast (minimum): all text meets 4.5:1 on the surface in both modes.
- 2.4.7 Focus visible: the focus ring meets 3:1.
- 2.5.8 Target size (minimum): each link is at least 48 px tall.
- 1.3.1: the arrow icons are decorative and have `aria-hidden="true"`.
- ARIA pattern: None.

## Related items

- `pagination`: numbered pages of results.
- `link`: with `arrow="start"`, the link to the parent page.
- `stepper`: shows the position in a flow of steps.
- `side-navigation`: the complete list of pages in the guide.
