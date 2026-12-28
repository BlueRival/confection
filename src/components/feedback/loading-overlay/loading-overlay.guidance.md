## When to use

- Content that is already on the page loads again, such as a table after a change of its filter.
- A form or a panel is being saved, and a second click would send it again.

## When not to use

- The content is not there yet and its layout is known: use `skeleton`.
- One button waits for its result: use the `loading` state of `button`.
- A small part refreshes, and its old content can still be used: use `spinner` beside it.
- A `data-table`, a `card` or a chart of this library loads: set its own `loading` or `skeleton`.
- The length of the job is known: use `progress-bar`.

## Content rules

1. Put the overlay around the smallest region that must wait, never around the whole page.
2. Name the work in `label`: "Saving the address", not "Please wait".
3. Say what is there now in `loaded-label`: "The address is saved".
4. Always end `loading`, also when the request failed. Then say what went wrong with an `alert-banner`.

## Accessibility

- 2.1.1 Keyboard: nothing in the content takes a key or the focus while it loads.
- 2.4.3 Focus order: the focus goes back to the control that had it. When that control is gone, it goes to the region.
- 4.1.3 Status messages: one polite message says what loads, and one that it has loaded. A fast answer has none.
- 1.3.1 Info and relationships: `aria-busy` marks the region while it loads.
- 2.3.3 Animation from interactions: the ring stands still for a person who asked for less motion.
- ARIA pattern: none. The region uses `aria-busy` and `inert`, and the message has `role="status"`.

## Related items

- `skeleton`: shapes in the place of content that is not there yet.
- `spinner`: a wait in a small place.
- `progress-bar`: a job of known length.
- `button`: has a `loading` state of its own.
