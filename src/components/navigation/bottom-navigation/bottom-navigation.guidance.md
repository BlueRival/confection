## When to use

- An application that people use on a phone has 3 to 5 main sections, and people move between them often.

## When not to use

- The window is wide: show `primary-navigation` or `side-navigation` there, and hide this bar. A page shows one of them at a time.
- There are more than 5 sections: use `primary-navigation`, which folds into a menu.
- The entries do something on the page, such as save or share: use `button-group`.
- It is a public website that people visit once: the links in `app-header` are enough.

## Content rules

1. Use 3 to 5 entries, with the most used one first. Their order and number stay the same on every page.
2. Use one short word for each name: "Reports". A long name takes a second line and makes the whole bar higher.
3. Choose an icon that fits the section, and use each icon once.
4. Mark exactly one entry as `current`. A page inside a section marks that section.
5. Place the bar last in the page, outside any part that scrolls on its own. On a page that can be shorter than the window, make the container a column that fills the window: `display: flex; flex-direction: column; min-block-size: 100dvh`.

## Accessibility

- 1.4.1 Use of color: the current section has a bar at its edge, a background, and a bold name.
- 1.4.10 Reflow: at 320 px, 5 entries fit next to each other, and a long name takes more lines.
- 2.4.11 Focus not obscured: give the page `scroll-padding-block-end: 5rem`, so a focused control scrolls to a place above the bar.
- 2.5.8 Target size: each link is at least 44 px high and fills its share of the width.
- 3.2.3 Consistent navigation: the entries keep their place on every page.
- 4.1.2 Name, role, value: the bar is a navigation landmark with a name, and the current link has `aria-current="page"`.

## Related items

- `primary-navigation`: the main sections in a wide window.
- `side-navigation`: the pages of one section.
- `tabs`: views of the same page.
- `button-group`: actions on the page.
