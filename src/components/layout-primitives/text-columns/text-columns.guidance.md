## When to use

- Text of many short parts that a reader scans, such as a newsletter, a list of changes or a glossary, on a page or on paper.
- A wide area of text whose lines are too long to read well in one column.

## When not to use

- Cards or panels side by side: use `grid`, which starts each one at the same height.
- Images of different heights: use `masonry`.
- A long text on a screen that is taller than the window: the reader has to scroll up for the next column. Use one column in a `container`.

## Content rules

1. Use 2 columns on a sheet of paper and at most 3 on a wide page. A narrow area gets fewer columns by itself.
2. Put each part in an `article` or a `section` with its own heading.
3. Put the class `cf-text-columns__across` on a heading, a table or a figure that needs the whole width. The text before it ends above it.
4. Put the class `cf-text-columns__whole` on a block that must not continue in the next column, such as a card.
5. A table of more than 3 columns lies across.
6. Align the text at the start and leave the other edge uneven.

## Accessibility

- 1.3.2 Meaningful sequence: the source has the order of reading: down the first column, then the next.
- 1.4.10 Reflow: the text is in 1 column at 320 CSS pixels.
- 1.4.12 Text spacing: the columns grow with the text and clip nothing.
- ARIA pattern: none.

## Related items

- `grid`, `masonry`: children in columns that each start at the top.
- `container`: one column with a width that is good to read.
- `document-page`: the sheet of a printed document. The example "Newsletter" shows both together.
