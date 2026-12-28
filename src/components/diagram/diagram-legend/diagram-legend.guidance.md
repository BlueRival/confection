## When to use

- A diagram has more than one kind of shape, line or frame, or its colors have a meaning.

## When not to use

- The colors of a chart: use `interactive-legend`, or the names at the lines of the chart.
- The steps of a flow: use a numbered list.

## Content rules

1. List every shape, line, frame and color that has a meaning in the diagram, and nothing else.
2. Give each entry the same settings as in the diagram. The symbol then looks the same.
3. A label states the meaning in 1 to 5 words: "Data", "Run by somebody else".
4. Write the nodes first, then the connectors, the groups and the step number.
5. Set `direction="down"` where the legend lies beside the diagram.

## Accessibility

- 1.3.1 Info and relationships: the entries are a list, named by the heading.
- 1.4.1 Use of color: each color has a label. A shape or an icon also tells the nodes apart where that is possible.
- 1.4.3 Contrast (minimum): the labels meet 4.5:1 in both modes.
- 1.4.11 Non-text contrast: the borders and the lines of the symbols meet 3:1 in both modes.
- ARIA pattern: none. The symbols are hidden from assistive technology, because the label says the meaning.

## Related items

- `diagram-canvas`, `sequence-diagram`: the diagrams that a legend explains.
- `drawing-title-block`: the project, the status and the date of a drawing.
