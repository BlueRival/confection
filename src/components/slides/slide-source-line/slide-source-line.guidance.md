## When to use

- Cite the system and the date behind a figure on a slide.
- End every slide that shows a number or a chart.

## When not to use

- The source of a figure in a document: use `figure-and-caption`.
- A list of sources: use `citation-reference`.
- The deck name: use `slide-footer`.

## Content rules

1. The line reads "Source: Service billing export and Security Command Center, October 31, 2026".
2. The line names the system and the date. It has 1 line.
3. Every slide that shows a figure has a source line.
4. The line holds nothing that the audience needs to read from a distance.

## Accessibility

- 1.4.3 Contrast (minimum): `color.text.secondary` meets 4.5:1 on `color.background.surface`, and `color.text.on-brand` meets 4.5:1 on `color.background.brand`, in both modes.
- 1.3.2 Meaningful sequence: the line is read after the content it cites.
- ARIA pattern: none.

## Related items

- `slide-footer`: the line under the source line.
- `big-number-block`: a figure that needs a source.
- `citation-reference`: the equivalent in a document.
