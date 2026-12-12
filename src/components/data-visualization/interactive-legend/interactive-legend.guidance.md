## When to use

- A chart of 3 to 8 series where readers compare subsets, such as the daily spend of 4 accounts.
- A chart that is crowded when every series shows.
- A scatter plot with groups the reader wants to compare one at a time.

## When not to use

- A chart with 1 or 2 series: use the plain `legend`.
- A legend that only explains colors and has no effect on the chart: use `legend`.
- A filter that changes the data set, not the display: use `filter-bar`.
- More than 8 series: group the smaller ones as "Other" before you chart them.

## Content rules

1. Series names are the names people use: "Ridgeline Outfitters". Use the same name in the chart, the tooltip, and the table.
2. A value, when shown, uses the chart's number format.
3. The group's accessible name says what the series are: "Accounts".
4. Do not rename the buttons by state. The name stays the same, and `aria-pressed` carries the state.

## Accessibility

- 1.3.1 Info and relationships: the items are `button` elements in a `group` with a name.
- 1.4.1 Use of color: a hidden series is shown by a dashed outline, a crossed-out eye, and a muted name, as well as a faint swatch. The swatch shape matches the chart marks.
- 1.4.3 Contrast (minimum): the name is 4.5:1 or more in both states.
- 1.4.11 Non-text contrast: the outline and the swatch of a shown series have at least 3:1 contrast with the surface.
- 2.1.1 Keyboard: every item works with Tab, Enter, and Space.
- 2.4.7 Focus visible: each item shows the focus ring.
- 2.5.8 Target size (minimum): each item is at least 32 px tall, and 24 px under compact density.
- 4.1.2 Name, role, value: the role is `button` and the value is `aria-pressed`.
- 4.1.3 Status messages: a polite live region announces each change.
- ARIA pattern: Button, toggle button (WAI-ARIA Authoring Practices).

## Related items

- `legend`: the plain legend with no behavior.
- `scatter-plot`, `bubble-chart`: charts that use it with `interactive-legend`.
- `line-chart`: a chart a page can pair with it, with `hide-legend`.
- `filter-bar`: filters that change the data set.
