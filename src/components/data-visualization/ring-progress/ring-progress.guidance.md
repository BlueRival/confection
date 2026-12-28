## When to use

- Show how much of one goal is done, such as systems with a tested backup or servers patched.
- Show several rings side by side in a summary, each with its own name and amounts.
- Show a result that has a natural whole of 100%, where the reader needs the percent and not a comparison.

## When not to use

- The task is running and the reader waits for it: use `progress-bar`, or `spinner` when the length is not known.
- The value is measured against a target or a limit that is not the whole: use `meter-and-progress-chart`.
- There are several values to compare with each other: use `bar-chart` with horizontal bars, because bars compare better than rings.
- The value splits into parts: use `proportion-bar` or `pie-chart`.
- The number alone says everything and needs no picture: use `stat-block`.

## Content rules

1. Name the measure with a noun phrase that says what is counted: "Systems with a tested backup".
2. Write the caption as the amounts behind the percent: "41 of 50 systems".
3. Use sentence case and no final period on the name or the caption.
4. Do not repeat the percent in the name or the caption.

## Accessibility

- 1.1.1 Non-text content: the ring has role `progressbar` with a name, and its value text states the percent and the amounts.
- 1.3.1 Info and relationships: the name and the amounts are real text under the ring.
- 1.4.1 Use of color: the percent is written as text in the center, and the arc color carries no status.
- 1.4.3 Contrast (minimum): the percent, the name, and the amounts use text tokens and meet 4.5:1.
- 1.4.11 Non-text contrast: the arc meets 3:1 against the surface in both modes.
- 1.4.4 Resize text and 1.4.10 Reflow: text keeps its size, and the container wraps rings that do not fit.
- 2.3.3 Animation from interactions: the ring does not animate.
- 4.1.2 Name, role, value: `progressbar` with `aria-valuemin` 0, `aria-valuemax` 100, `aria-valuenow`, and `aria- valuetext`.
- ARIA pattern: no APG pattern covers a ring. The WAI-ARIA progressbar role gives it a name and a value.

## Related items

- `progress-bar`: the same task as a bar, for work that is running.
- `meter-and-progress-chart`: progress toward a target, with the target marked.
- `stat-block`: the number alone.
- `proportion-bar`: one whole split into parts.
