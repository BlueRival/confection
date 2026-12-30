## When to use

- Lay out cards, stat blocks, or figures of equal importance in columns.
- Place 2 related panels side by side on wider screens.
- Put a side column beside the main content of a page, such as a list of the sections or a panel of facts: `cf-grid--side-start` or `cf-grid--side-end`. The side column takes a third, a quarter with `cf-grid--side-narrow`, or the width of what is in it with `cf-grid--side-fit`, such as a `side-navigation`. It lies under or above the main column in a narrow container.

## When not to use

- The 12-column page grid of a page layout: use the layout items.
- Children of different widths in one row: use `cluster`.

## Content rules

None.

## Accessibility

- 1.3.2 Meaningful sequence: cells fill rows in source order. The grid never reorders cells.
- 1.4.10 Reflow: the grid is 1 column at the narrow range. A side column follows the order of the page: put it first in the page when a reader needs it first.
- ARIA pattern: none. The grid is a layout. Use `table` for data in rows and columns.

## Related items

- `stack`, `cluster`, `container`, `card`, `side-navigation`.
