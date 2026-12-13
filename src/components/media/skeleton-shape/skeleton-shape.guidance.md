## When to use

- Build the placeholder for a card, a row, a chart, or a detail panel that waits for data.
- Match the size of the content that replaces the shape, so the page does not move when the content arrives.

## When not to use

- The whole behavior of loading, with timing, status messages, and failure: use `loading-state`, which uses this item.
- A job with a known length: use `progress-bar`.
- A button that waits for a result: use the loading state of `button`.
- A request that failed or returned nothing: use `error-state` or `empty-state`.

## Content rules

1. A shape holds no text. The loading region carries a hidden status message that names what loads: "Loading projects".
2. Build placeholders with the same number of lines, columns, and rows as the content, so nothing moves when the content arrives.
3. Use the fewest shapes that show the layout. A table placeholder is 5 rows, not 50.

## Accessibility

- 1.1.1 Non-text content: every shape has `aria-hidden="true"`. It is decoration.
- 4.1.3 Status messages: the region that loads sets `aria-busy="true"` and holds one polite status message.
- 2.2.2 Pause, stop, hide: the band stops under `prefers-reduced-motion: reduce`.
- 2.3.1 Three flashes: the band is a slow gradient and does not flash.
- 1.4.11 Non-text contrast: a skeleton shape is decoration and is exempt.
- ARIA pattern: none.

## Related items

- `loading-state`: the component that owns timing, status messages, and failure. It draws every placeholder with `skeleton-shape`.
- `skeleton-loader`: the component that swaps placeholders for content. It draws every placeholder with `skeleton-shape`.
- `card`: the shell of a placeholder card.
- `avatar`, `image`: the content that a circle or a block stands for.
- `progress-bar`: the indicator for a job with a known length.
