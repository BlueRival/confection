## When to use

- Show budget used against a budget, such as $412K of $500K.
- Show quota, storage, or capacity used against its limit.

## When not to use

- A task that is running and will finish: use `progress-bar`.
- A share of a whole across several parts: use a stacked bar chart.
- Items compared with each other: use `ranked-bar-list`.
- A value with no limit: use `stat-block`.

## Content rules

1. The label names the measure in sentence case: "Monthly budget", "Storage used".
2. The value states the used amount, the limit, and the percentage: "$412K of $500K used (82 percent)".
3. The status text names the state and the threshold: "Over 80 percent of budget". It does not use "Warning" alone.
4. Use the same thresholds for the same measure in every product.

## Accessibility

- 1.4.1 Use of color: the warning and error states have a shape and words in `status`. The color of the fill is an extra cue.
- 1.1.1 Non-text content: the figures are text, so the bar needs no text alternative.
- 1.4.11 Non-text contrast: the fill and the track edge meet 3:1 on the surface.
- 1.4.3 Contrast (minimum): every text color meets 4.5:1 on `color.background.surface` and `color.background.canvas` in both modes.
- 1.4.4 Resize text and 1.4.10 Reflow: the content wraps and does not overflow at 320 CSS pixels and 200 percent text.
- In forced colors mode the track has an outline and the fill uses the highlight color.
- ARIA pattern: none. The bar is decorative and the text carries the meaning.

## Related items

- `progress-bar`: a bar for a task that is running.
- `ranked-bar-list`: bars that compare items.
- `stat-block`: the figure without a bar.
- `status-dot`: a state mark beside text.
