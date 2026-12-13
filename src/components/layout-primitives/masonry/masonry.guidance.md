## When to use

- Show items of clearly different heights, such as notes, quotes, or pictures, where cutting them to one height would lose something.
- The items are browsed, not compared.

## When not to use

- The items have about the same height, or the reader compares them: use `grid`.
- The items have a rank or a date that matters: use a list or `timeline`. In columns, the reader cannot tell quickly which item comes next.
- A set of pictures that open larger: use `image-gallery`.

## Content rules

1. Put each item in one element. Text outside an element is not shown.
2. Put the most important items first. They are at the top.
3. Use one kind of item. A mix of cards, quotes, and pictures looks like a page that has not finished loading.
4. Set the width and height of each picture, so the items do not move when it arrives.
5. Use at most about 100 items, and a button that loads more after that.

## Accessibility

- 1.3.2 Meaningful sequence: no item starts above the one before it, and Tab and screen readers follow the order of the page.
- 1.4.10 Reflow: the layout is 1 column when only 1 fits.
- 2.4.3 Focus order: the order is the same at every width.
- ARIA pattern: none. The element is a layout. Give each item a heading, or set `role="list"` on a wrapper and `role="listitem"` on each item when the number of items matters.

## Related items

- `grid`: items of equal height.
- `image-gallery`: pictures that open larger.
- `stack`, `cluster`.
