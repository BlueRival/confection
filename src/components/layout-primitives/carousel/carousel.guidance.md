## When to use

- Show a set of 4 to 12 items of the same kind that the reader may skip, such as related guides or recent news, where a grid would push the rest of the page too far down.

## When not to use

- The reader needs every item, or has to compare them. Items outside the row are easy to miss: use `grid`.
- An item holds the main message of the page. Put it on the page, not in a row that scrolls.
- The pictures open large: use `image-gallery`.
- The items are parts of one task in order: use `stepper`.
- The items are rows of data: use `data-table`.

## Content rules

1. Set `heading` to say what the items are: "Related guides". When the page already has that heading, set `label` to the same words.
2. Put the most important items first. Many readers see only the first ones.
3. Give every item the same build, such as one `card` with `href` each. They all take the height of the tallest one.
4. Use at most 12 items. Link to the full list for more.
5. Set `item-width` to `full` only when each item needs the whole width, such as a wide picture.

## Accessibility

- 1.4.10 Reflow: at 320 px the row shows one item at a time, and only the row scrolls sideways, never the page.
- 2.1.1 Keyboard: the two buttons reach every item. Tab also reaches the links inside the items, and the row scrolls to the one that has the focus.
- 2.2.2 Pause, stop, hide: the row never moves on its own.
- 2.3.3 Animation from interactions: with reduced motion set, a press of a button changes the items at once.
- 2.5.7 Dragging movements: everything a swipe does, a button does as well.
- 4.1.3 Status messages: after a press of a button, a screen reader says which items show: "4 to 6 of 8".
- ARIA pattern: carousel without automatic rotation. The items are a list, so a screen reader also gives their number.

## Related items

- `grid`: every item in view, in rows and columns.
- `image-gallery`: small pictures that open large.
- `masonry`: items of different heights in columns.
- `card` with `href`: an item that leads to another page.
