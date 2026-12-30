## When to use

- Link the 3 to 6 main sections of an application from its header.
- Set `collapsible` in a header, so the list waits behind a menu button where there is little room.
- Show the current section so that users know where they are.
- Group the pages of a section under one button when users often go straight to one of them.

## When not to use

- The pages inside one section: use `side-navigation`.
- Moving between steps of a task: use `stepper`.
- Switching views of the same content on one page: use `tabs`.
- Actions: use `button`, or `dropdown-menu` for a set of actions.

## Content rules

1. Name each link with the section noun, such as "Budgets". Do not start with a verb.
2. Use sentence case, at most 3 words, and no final period.
3. Use 3 to 6 links. Order them from most to least used.
4. Give a group 2 to 7 links. Its button only opens the panel, so when the section has a page of its own, make that page the first link.
5. Set `overflow` to `more` when the labels can be too long for the row, such as in a translation. The entries that do not fit move into a "More" group. Put the most used entries first, because the last ones move first.
6. The nav's accessible name states its purpose, such as "Primary".
7. An entry takes the fields that `dropdown-menu` lists. This navigation draws `label`, `href`, `icon`, `current`, `disabled` and `children`. An entry without `href` is a button, and `cf-select` reports the choice.

## Accessibility

- 1.4.3 Contrast (minimum): text meets 4.5:1 on `color.background.surface` and on `color.background.brand`.
- 1.4.1 Use of color: the current link has an indicator border and bold text.
- 1.4.11 Non-text contrast: the on-brand indicator and focus ring meet 3:1 on the navy bar.
- 1.4.13 Content on hover or focus: a panel opens on a click, Enter or Space, never on hover.
- 2.1.1 Keyboard: Tab moves through the buttons, the links and the links of the open panel. Escape closes the panel and returns focus to its button.
- 2.4.3 Focus order: when the entry that has focus leaves the row, focus moves to the "More" button.
- 2.4.7 Focus visible: the focus ring is inside the link so that it is never clipped.
- 2.4.8 Location: `aria-current="page"` marks the current link.
- 2.5.8 Target size (minimum): links are 44 px tall in the list and 48 px in the row.
- 4.1.2 Name, role, value: the `nav` landmark has an accessible name, and the links are native `a` elements.
- ARIA pattern: the `nav` landmark and `aria-current`. A group follows Disclosure Navigation: a button with `aria-expanded` and a plain list of links, with no menu roles.

## Related items

- `band`: the bar of the header that holds the navigation. On a brand band use `variant="on-brand"`.
- `dropdown-menu`: a menu of actions, not of pages.
- `side-navigation`: the navigation for the pages inside one section.
- `tabs`: switches views on one page.
- `breadcrumb`: shows the path to the current page.
