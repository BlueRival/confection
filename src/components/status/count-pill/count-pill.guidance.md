## When to use

- Show the number of items behind a tab, such as 47 open findings.
- Show a count beside a section heading or a navigation item.

## When not to use

- A state word: use `badge` or `status-pill`.
- A count that is the main figure: use `stat-block`.
- A category: use `tag`.

## Content rules

1. The content is a number with digit grouping. Show "99+" for a count above 99.
2. Add hidden text after the number to say what it counts: "47 open findings".
3. Hide the pill when the count is 0, unless 0 is the answer the reader needs.

## Accessibility

- 1.4.1 Use of color: the number is text. The variant color is an extra cue.
- 1.4.3 Contrast (minimum): every text color meets 4.5:1 on `color.background.surface` and `color.background.canvas` in both modes.
- In forced colors mode the pill has an outline.
- ARIA pattern: none. The hidden text gives the count its meaning.

## Related items

- `badge`: a count or a short state with square corners.
- `tabs`: the usual place for a count pill.
- `stat-block`: a count as the main figure.
