## When to use

- Build a component of your own that shows places in rows and columns, such as a slot map, a floor plan, or a tile picker. The grid gives equal cells, their states and their colors. The application adds the content, the meaning of a cell, and its own motion.
- Show a small position inside text or a table, with the `mini` variant.

## When not to use

- Tabular data with headers that a reader sorts or compares: use `data-table`.
- Cards or figures that vary in size: use `grid`.
- A calendar or a date choice: use `date-picker`.
- A state for each pair of a row and a column: use `table` with `fill-cells`.

## Content rules

1. A cell holds one short piece of content: a number, a letter, or a mark.
2. Every `button` cell and every `button` column has an accessible name that states its place and action, such as "Assign slot 7". The `cell-name` attribute is the text before the number of an empty `button` cell, and the `column-name` attribute is the text before the number of a `button` column.
3. Labels under columns are short numbers or letters.
4. A message in the scrim overlay is one sentence that states why the grid cannot be used and when it will be.

## Accessibility

- 1.4.1 Use of color: color never carries the meaning alone. The current and emphasis states add a thick border, and the content of a cell states its fact in text. A cell that holds only a mark has a name that states the fact.
- 1.4.11 Non-text contrast: the current and emphasis borders and the focus ring meet 3:1 on their backgrounds.
- 1.4.3 Contrast (minimum): cell text meets 4.5:1 on the cell background in both modes.
- 2.1.1 Keyboard: every `button` cell and column is reachable and works by keyboard.
- 2.4.7 Focus visible: an enabled `button` cell shows the system focus ring.
- 2.5.8 Target size (minimum): a `button` cell is at least `size.target.min` wide.
- 4.1.2 Name, role, value: a `button` has a name, `aria-current` marks the current cell, and `aria-disabled` marks a locked grid.
- ARIA pattern: none for the grid. The application adds `role="grid"` and arrow-key movement only when it builds that behavior.

## Related items

- `grid`: equal columns of content that collapse on narrow widths.
- `marker`: a disc, square, or letter that an application places in a cell.
- `table`: with `fill-cells`, a named state for each pair.
