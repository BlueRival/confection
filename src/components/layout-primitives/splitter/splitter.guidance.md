## When to use

- Two parts of a page are used together, and how much room each needs depends on the user: a list and its text, a form and its preview, a text and its translation.
- Three or more areas, as in an editor: put a splitter inside a pane of another one.

## When not to use

- One size is right for everyone: use `grid`.
- A table with a panel that opens and closes for the chosen row: use `split-panel-screen`. It has a title, a close button and the same handle.
- The user compares two pictures of the same thing.
- On a phone. The panes come under each other there, and the user cannot resize them.

## Content rules

1. Say in `label` what the handle resizes: "Resize the list of messages".
2. Set `size` to what most users need. Few of them move the handle.
3. Set `min` and `max` so that both panes stay readable at each end.
4. Put the pane that is read first in `start`.
5. Set a height on the element when the panes scroll. Panes above each other are 24 rem high in total when no height is set.
6. To keep the size for the next visit, save the `size` of the event `cf-resize`, and set it when the page opens.

## Accessibility

- 1.3.1 Info and relationships: the handle is a `separator` with its size as its value, and names the pane that it resizes.
- 1.4.10 Reflow: panes side by side come under each other below 480 pixels.
- 2.1.1 Keyboard: the arrow keys move the handle one step, Home and End move it to its limits, and Enter switches between the smallest size and the one before.
- 2.5.7 Dragging movements: a double click on the handle switches between the smallest size and the one before, so both are reached without a drag.
- 2.5.8 Target size: the handle is at least 24 by 24 pixels, although its line is thin.
- ARIA pattern: Window Splitter.

## Related items

- `split-panel-screen`: a table with a detail panel that opens and closes.
- `list-and-detail`: a list and its detail, which become two views on a phone.
- `grid`: columns that the user does not resize.
