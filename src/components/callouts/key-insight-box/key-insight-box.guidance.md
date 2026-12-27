## When to use

- Lead a report page or a section with its one conclusion.
- State a finding that a leader reads in 5 seconds, such as a percentage change with its meaning.

## When not to use

- The message is a risk or a status: use a status callout.
- The content is a figure only, with no conclusion: use `stat-block` or `metric-card`.
- The excerpt repeats page text: use `pull-quote`.
- More than one finding must be shown: use `metric-strip`.

## Content rules

1. The title is one sentence that states a result and its direction: "Batch processing finishes 40 percent faster."
2. The figure is the number in the title, with its unit. Do not add a second figure.
3. The body gives the period and the comparison in 2 sentences or fewer.
4. The source names the system and the month: "Source: Cloud Monitoring, October 2026".
5. Use no more than 1 key insight box on a page, and 1 strong box in a report.

## Accessibility

- 1.3.1 Info and relationships: the title is a real heading at the level that fits the page outline, and the box is an `aside` labelled by it. The `heading-level` attribute sets the level, from 1 to 6. The default is 3.
- 1.4.3 Contrast (minimum): all text meets 4.5:1 on the box surface in both modes. In the strong variant, text uses `color.text.on-brand`.
- 1.4.1 Use of color: the finding is written in words, and the surface only emphasizes it.
- 1.4.4 Resize text: the layout reflows at 200 percent text size.
- ARIA pattern: landmark `complementary` through `aside`, with `aria-labelledby`.

## Related items

- `callout`: a message to the reader.
- `stat-block`: a figure with a label.
- `pull-quote`: an excerpt set large.
- `heading`: the type source for the title.
