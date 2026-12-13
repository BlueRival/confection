## When to use

- A small region refreshes in place, such as the figures on a card, a table cell, or a panel header.
- A control next to a field checks a value, such as "Checking name" beside a project name.
- A small space has no room for a label, a bar, or placeholder shapes.

## When not to use

- A whole region or page loads: use `skeleton-loader`.
- The job has a known length: use `progress-bar` with the percentage.
- An action started by a button is running: use the `loading` state of `button`. The button draws its own spinner (`cf-button__spinner`) and keeps its label. Do not place `spinner` inside a button.
- The wait is longer than about 10 seconds: use `progress-bar` or `skeleton-loader` with text that says what is happening.
- Nothing is loading, and the item only needs a status: use `status-indicator`.

## Content rules

1. Name the work in the label: "Loading budgets", "Checking name", "Refreshing figures".
2. Use the present participle and no final period.
3. When the label is only "Loading", set it on a spinner that sits next to the content it replaces, so the context is clear.
4. Do not add a percentage. A job with a percentage uses `progress-bar`.

## Accessibility

- 4.1.3 Status messages: the block has `role="status"` and a text label.
- 1.4.1 Use of color: the label gives the meaning. The ring adds to it.
- 1.4.11 Non-text contrast: the arc meets 3:1 on the page surface in both modes.
- 2.2.2 Pause, stop, hide: the spinner is part of an activity in progress, and it stops under reduced motion.
- 2.3.3 Animation from interactions: the turning motion is removed under reduced motion. The label becomes visible.
- 1.3.1 Info and relationships: the ring is decoration and is hidden from assistive technology.
- Forced colors: the arc uses `Highlight` and the rest uses `GrayText`.
- ARIA pattern: the `status` role (WAI-ARIA Authoring Practices).

## Related items

- `skeleton-loader`: placeholder shapes for a region or page.
- `progress-bar`: a job of known length.
- `button`: draws its own spinner in the loading state.
- `status-indicator`: a status with a shape, not a wait.
- `loading-state`: the component that decides between the loading indicators.
