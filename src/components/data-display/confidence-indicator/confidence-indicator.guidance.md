## When to use

- Show the confidence of a cost forecast or a capacity estimate.
- Show the confidence of a result that comes from a model or a sample.

## When not to use

- A health state: use `status`.
- A severity level: use `tag` with a tone and `mark="tone"`.
- A progress value: use `progress-bar`.

## Content rules

1. Use the scale that your readers know, and the same one everywhere: a percentage with `percent`, low, medium and high with `level`, or your own names in `levels`.
2. Give a percentage only when it was measured or calculated. For a judgment, use levels.
3. Name your own levels so that each one makes sense without the segments: "Almost certain" and not "Level 5". Keep to seven at most.
4. The detail names the basis of the estimate.

## Accessibility

- 1.4.1 Use of color: the label states the confidence in words, and the bar or the segments show the same.
- 1.4.11 Non-text contrast: the outline of the bar and of each segment meets 3:1 on the surface.
- 1.4.3 Contrast (minimum): every text color meets 4.5:1 on `color.background.surface` and `color.background.canvas` in both modes.
- A screen reader hears "Confidence:" before a level of your own, because the name alone does not say what it is about.
- In forced colors mode the bar and the segments keep their colors.
- ARIA pattern: none. The bar and the segments are decoration.

## Related items

- `progress-bar`: a value against a limit, with `measure`.
- `status`: the state of a service.
- `tag`: a state or a severity level in a word.
