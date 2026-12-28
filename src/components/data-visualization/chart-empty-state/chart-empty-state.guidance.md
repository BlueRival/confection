## When to use

- A chart whose data list is empty: no billing yet, no incidents recorded, no projects enrolled.
- A chart whose filters match nothing.
- Any chart that would otherwise show an empty frame with axes and no marks.

## When not to use

- A whole page or list with nothing in it: use `empty-state`.
- A search that found nothing: use `no-results-state`.
- Data that failed to load: use `error-state`.
- Data that is still loading: use `skeleton`.
- A chart with data where every value is zero: draw the chart. Zero is data.

## Content rules

1. The title states the fact: "No spend recorded for October 2026", "No status history yet". Never "Nothing here!" or "Oops".
2. The text says why and what happens next, with real figures: "Billing data for a month appears on the 2nd of the next month."
3. The action names what it does: "Clear filters", "Open the project list".
4. Do not blame the user, and do not use humor or exclamation marks.
5. When the empty period is good news, say so: "No incidents between August 3 and October 31, 2026".

## Accessibility

- 1.3.1 Info and relationships: the empty state is a `section` labelled by its title. The title has `role="heading"` with the level set by `level`.
- 1.1.1 Non-text content: the art is decoration (`aria-hidden="true"`). The title carries the meaning.
- 1.4.3 Contrast (minimum): title and text use primary and secondary text colors on `color.background.surface-subtle`.
- 4.1.3 Status messages: when a user action empties a chart, such as a filter change, announce the title once through the page's polite status region.
- ARIA pattern: None.

## Related items

- `empty-state`: the empty state of a page or list. This component uses the markup of the empty-state component (the `cf-empty-state` classes) and adds only chart sizes.
- `no-results-state`, `error-state`, `skeleton`: the other reasons for no content.
- `chart-layout`: the title and the takeaway around a chart, or around this message.
- `scatter-plot`, `bubble-chart`, `heatmap`, `matrix-grid`, `status-strip`, `gantt-chart`, `roadmap-chart`: charts that show it.
- `button`: the action.
