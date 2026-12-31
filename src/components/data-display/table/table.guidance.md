## When to use

- Show records that a reader compares across columns, such as service workloads by account with cost and status.
- Show a short list of figures with a total, such as monthly cost by account.
- Show a state for each pair of a row and a column, such as each requirement for each product, with `fill-cells`.
- Publish tabular data in a document or on a page, where each cell has a column name and a row name.

## When not to use

- A table that a reader sorts, filters, selects from, or pages through: use the interactive `data-table` component.
- A single figure with its change: use `stat-block`.
- Layout of page content: use `grid` or `stack`. A table holds data only.
- A trend or a comparison across time: use a chart.

## Content rules

1. The caption names the subject and the period: "Service workloads by account, October 2026". It has no final period. `caption-note` adds one sentence on the unit, the period, or the source: "Amounts in US dollars. Source: billing export."
2. A column name is 1 to 3 words in sentence case. It names the data and puts the unit in the name when every cell shares it: "Monthly cost (USD)".
3. A cell holds one value. Write numbers with digit grouping and the same number of decimals down a column. A column with `numeric` aligns them at the end, in digits of equal width. An identifier, such as a project number, is no such number.
4. An empty cell is empty. Do not write "N/A" or a dash unless the reader needs to know the value is missing.
5. The last row, from `totals-label` and `totals`, states a total that the rows above add up to and says which: "Total, 5 workloads". `subtotal` makes it a subtotal. A column with no total stays empty.
6. With `fill-cells`, name the states in a legend above the table. Give each state its own tone and icon, and a word of one or two words. `iconOnly` suits the state that most cells have, so that the others stand out.
7. The name of the wrapper repeats the caption and adds "scrollable". The `label` attribute replaces it.

## Accessibility

- 1.3.1 Info and relationships: the table draws a `caption`, `th` with `scope`, and `td`. In the stacked form it repeats the table roles on each element, because a block display removes table semantics in some browsers.
- 1.4.1 Use of color: a status in a cell is given by text and a shape (`tag`), never by color alone. A filled cell has an icon and a word, and with `iconOnly` the word is read aloud. Stripes carry no meaning.
- 1.4.3 Contrast (minimum): header text meets 4.5:1 on `color.background.surface-subtle` in both modes.
- 1.4.10 Reflow: the wrapper scrolls a wide table inside itself, so the page does not scroll in 2 directions at 320 CSS pixels. The scroll region is focusable, so a keyboard user can scroll it (2.1.1 Keyboard).
- 1.4.4 Resize text and 1.4.12 Text spacing: cells grow with their text.
- ARIA pattern: none for the table. The wrapper is a labelled region.

## Related items

- `figure-and-caption`: the caption of a chart or an image.
- `tag`: a state, a count or a change in a cell.
- `data-table`: the interactive table.
