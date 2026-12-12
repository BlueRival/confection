## When to use

- A region or page holds content that arrives after the page draws, such as a list of projects or a card of figures.
- The layout of the content is known before the content arrives.
- The wait is from 300 ms to about 10 seconds.

## When not to use

- The wait is shorter than 300 ms: show nothing, and show the content when it arrives.
- A small space or a button waits for a result: use `spinner`, or the `loading` state of `button`.
- The job has a known length: use `progress-bar`.
- The load failed: replace the skeleton with `error-state`.
- There is no content: use `empty-state`.

## Content rules

1. Match the skeleton to the content: the same number of rows, and the same kind of shapes.
2. Name the content in `label` and `loaded-label`: "Loading projects" and "Projects loaded".
3. Do not put text, numbers, or icons in a skeleton.
4. Do not show a skeleton over content the reader is already reading. Keep the old content and refresh it in place with a `spinner`.
5. After 30 seconds with no response, replace the skeleton with `error-state`.

## Accessibility

- 4.1.3 Status messages: one polite announcement when loading starts and one when the content arrives. No other announcements.
- 1.3.1 Info and relationships: `aria-busy="true"` marks the region as updating. The skeleton shapes are hidden from assistive technology (`aria-hidden="true"`).
- 2.2.2 Pause, stop, hide: the shimmer is part of an activity in progress. It stops under reduced motion.
- 2.3.3 Animation from interactions: motion is removed under reduced motion.
- 1.4.11 Non-text contrast: a skeleton shape is decoration and is exempt. The content that replaces it meets contrast.

## Related items

- `skeleton-shape`: draws every placeholder shape, including the shimmer.
- `spinner`: a turning ring for a small region.
- `progress-bar`: a job of known length.
- `loading-state`: the component that decides when to show a skeleton, and for how long.
- `error-state`: replaces the skeleton when the load fails.
- `empty-state`: replaces the skeleton when there is no content.
