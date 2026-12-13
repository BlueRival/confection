## When to use

- A region of a page waits more than 300 ms for data: a table, a list of cards, a detail panel, a chart.
- A button starts an action that takes more than 300 ms and the user waits for the result.
- A job has a known length, such as an export or a migration, and the user can watch it.

## When not to use

- The wait is shorter than 300 ms: show nothing. A flash of placeholder is slower to read than the content.
- The request failed or timed out: use `error-state`.
- The request returned nothing: use `empty-state` or `no-results-state`.
- The whole portal is unavailable: use `error-page`.
- A job runs in the background and the user can leave: use `toast` to report the result.

## Content rules

1. The hidden status is the `label` attribute. It names what loads: "Loading projects", "Loading the budget summary". Never "Loading" alone.
2. A progress bar label names the job and its state: "Exporting 1,240 findings". The value text gives the percentage: "62%".
3. When the job finishes, say what the user can do: "Export ready. Download findings-2026-10-30.csv."
4. A button label stays the same while its spinner shows. Do not change "Request a project" to "Loading".
5. Do not use humor, tips, or quotations in a loading state.

## Accessibility

- 4.1.3 Status messages: the loading and loaded messages use a polite status region, announced once each.
- 1.3.1 Info and relationships: `aria-busy="true"` on the region tells assistive technology that content is updating.
- 2.2.2 Pause, stop, hide: the shimmer stops under `prefers-reduced-motion: reduce`, and a skeleton never shows for more than 30 seconds.
- 2.3.1 Three flashes: the shimmer is a slow gradient and does not flash.
- 1.4.11 Non-text contrast: the skeleton is decoration and is exempt. The progress bar meets 3:1.
- 2.4.3 Focus order: focus does not move when content replaces the skeleton, unless the user's action started the load.
- ARIA pattern: None. `progress-bar` follows the Progressbar role.

## Related items

- `skeleton-shape`: draws every placeholder shape, including the shimmer.
- `error-state`: replaces the skeleton when the request fails.
- `empty-state`, `no-results-state`: replace the skeleton when the request returns nothing.
- `progress-bar`: the indicator for a job with a known length.
- `button`: the loading state with a spinner.
- `data-table`: shows skeleton rows with its `loading` setting.
- `toast`: reports the result of a job the user left.
