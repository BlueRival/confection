## When to use

- A region holds content that arrives after the page draws, such as a table, a list of cards, a detail panel or a chart, and its layout is known.
- The wait is from 300 ms to about 10 seconds.

## When not to use

- The wait is shorter than 300 ms: show nothing. A flash of gray shapes is slower to read than the content.
- A small space or a button waits for a result: use `spinner`, or the `loading` state of `button`.
- The job has a known length, such as an export: use `progress-bar`.
- A `data-table`, a `card` or a chart of this library loads: set its own `loading` or `skeleton`, which keeps its frame.
- The request failed or returned nothing: replace the skeleton with `error-state`, `empty-state` or `no-results-state`.

## Content rules

1. Match the content: the same shape, and the same number of lines, cards or rows, so the page does not move when the content arrives.
2. Name what loads in `label`: "Loading projects", never only "Loading". Give one label to a region, not one to each shape.
3. Use the fewest shapes that show the layout: 5 rows, not 50.
4. Do not put text, numbers or icons in a skeleton.
5. Do not show a skeleton over content that a person is already reading. Keep the old content, and show a `spinner`.
6. After 30 seconds without an answer, replace the skeleton with `error-state`.

## Accessibility

- 1.3.1 Info and relationships: `aria-busy="true"` marks the region that loads. The shapes are hidden from a screen reader.
- 2.2.2 Pause, stop, hide: the band that moves over the shapes stops for a person who asked for less motion.
- 2.3.1 Three flashes: the band is a slow gradient and does not flash.
- 2.4.3 Focus order: the focus does not move when the content replaces the skeleton.
- 4.1.3 Status messages: one polite message says what loads, and one that it has loaded.

## Related items

- `spinner`: a turning ring for a small region.
- `progress-bar`: a job of known length.
- `error-state`, `empty-state`, `no-results-state`: what replaces the skeleton when there is no content.
- `data-table`, `card`: components that draw a skeleton of their own.
