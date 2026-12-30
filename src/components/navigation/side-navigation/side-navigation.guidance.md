## When to use

- A section of an application has more than 5 pages that users move between often.
- The pages have a shallow grouping of 1 level, such as "Requests" with "Pending approval" and "Approved".
- Use the collapsed rail in tools where users work in wide data views and know the sections by icon.

## When not to use

- The main sections of the application: use `primary-navigation`.
- A section with 5 pages or fewer: use `tabs` or links in the page.
- A hierarchy deeper than 2 levels: reorganize the content, or use `tree-view`.
- Steps of a task: use `stepper`.

## Content rules

1. Name each link with the page noun, such as "Pending approval". Use sentence case, at most 3 words, and no final period.
2. Order links from most to least used. Put "Overview" first when the section has one.
3. Give every top-level item an icon when the navigation can be collapsed. Do not use an icon for a child link. In the rail a group shows only its icon, so give it a page of its own, or a link as its first child.
4. The button text is "In this section". The nav's accessible name names the section, such as "Projects section".
5. Set `sticky` for a menu beside a long page: it stays in view, below a header that stays at the top, and scrolls by itself when it is longer than the window.
6. The entries are the ones that `dropdown-menu` takes, so one list can stand here on a wide page and open from a button on a narrow one. The guidance of `dropdown-menu` lists the fields. This navigation draws all of them but `shortcut`, `type` and `checked`.
7. Use a `heading` or a `divider` to part more than 7 entries. An entry without `href` is an action: `cf-select` reports it.

## Accessibility

- 1.4.3 Contrast (minimum): link text meets 4.5:1 on `color.background.surface` and on `color.state.selected`.
- 1.4.1 Use of color: the current link has a start bar and bold text.
- 2.4.7 Focus visible: the focus ring is inside the link so that it is never clipped.
- 2.4.8 Location: `aria-current="page"` marks the current link.
- 2.5.8 Target size (minimum): links and chevron buttons are 40 px or taller.
- 4.1.2 Name, role, value: the group button exposes `aria-expanded`. A rail link keeps its label as the accessible name and as the `title`.
- 1.4.10 Reflow: the narrow form fits 320 CSS pixels.
- ARIA pattern: Disclosure Navigation (WAI-ARIA Authoring Practices). Links are native `a` elements, and the rail does not hide the label from assistive technology.

## Related items

- `primary-navigation`: the main sections, above the section navigation.
- `grid`: puts the menu beside the content, with `cf-grid--side-start cf-grid--side-fit`.
- `band`: the bar of the header, which stays at the top of the window with `cf-band--sticky`.
- `dropdown-menu`: the same list of entries, behind a button.
- `tabs`: switches views on one page.
- `breadcrumb`: shows the path to the current page.
- `tree-view`: for a hierarchy deeper than 2 levels.
