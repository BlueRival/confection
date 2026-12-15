## When to use

- The top of every screen inside an `app-shell`: the title of the screen, and its actions.
- A screen that needs a line that names its service or section above the title, or a short lead under it.

## When not to use

- The header of the whole site, with the logo and the navigation: use `app-header`.
- The title of a section inside a screen: use a heading.
- A slide or a document: use the title of that slide or document layout.

## Content rules

1. The title names the screen in sentence case: "Overview", "Pending approvals".
2. The eyebrow names the service or the section in 1 to 3 words.
3. The lead states the situation in 1 or 2 sentences, with figures where there are any.
4. The first action is the primary action of the screen. A screen has 1 primary action.
5. Action labels start with a verb: "Create project", "Export".

## Accessibility

- 1.3.1 Info and relationships: the title is a real heading at the level of `heading-level` (1 to 6, default 1). A screen has 1 `h1`.
- 2.4.2 Page titled: the title of the screen matches the title of the browser page.
- 2.4.3 Focus order: the actions follow the title in the focus order, in the order they are shown.
- 1.4.10 Reflow: at 320 CSS pixels the actions wrap below the title, with no sideways scrolling.

## Related items

- `app-shell`: the frame the header sits in.
- `app-header`: the header of the whole site.
- `eyebrow-label`, `page-title`, `body-text`: the text styles of the header.
- `button`: the actions.
