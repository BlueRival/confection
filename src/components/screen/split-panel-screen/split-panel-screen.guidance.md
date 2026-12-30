## When to use

- A table of records with a panel that shows the selected record, where the reader compares several records in turn.
- An editing screen with a live preview or a help panel beside it.
- A review screen with the document in the main content and the review checklist in the panel.

## When not to use

- A list and a detail that are 2 views of the same task on a narrow screen: use `list-and-detail`.
- A record that needs a whole page: give it a page of its own, with `tabs` for its sections.
- A short message or confirmation: use a `modal-dialog` or an `alert-banner`.
- Content that the reader needs once: link to it.

## Content rules

1. The panel title names the record or the topic: "storefront-prod", "Help for this form". It never says "Details".
2. The control that opens the panel names what opens: "Show details", "Open the checklist".
3. The panel holds 1 task. Content that needs more than the panel scroll height moves to a page of its own.
4. The close button says "Close panel". It has a visible text label or a `title` and accessible name that say so.

## Accessibility

- 1.3.1 Info and relationships: the panel is a `complementary` landmark labelled by its title.
- 2.1.1 Keyboard: on the divider, the arrow keys move it by 1 step of `space.200`, Home and End set the panel to its minimum or maximum width, and Enter toggles between the last width and the minimum width. A drag is not the only way to resize.
- 2.5.7 Dragging movements: a double click on the divider switches between the smallest size and the one before, so both are reached without a drag.
- 2.4.3 Focus order: the panel follows `main` in the DOM and on the screen, and focus returns to the opener on close.
- 4.1.3 Status messages: a change in the panel content is announced in the polite status region.
- 1.3.1 Info and relationships: the panel title is a heading at the level of `heading-level` (1 to 6, default 2).
- 1.4.10 Reflow: the panel replaces `main` at 320 CSS pixels.
- ARIA pattern: Window Splitter.

## Related items

- `app-shell`: the frame, and the supporting pane that does not resize.
- `list-and-detail`: the list and detail layout that becomes 2 views on narrow screens.
- `data-table`: the usual `main` content.
- `splitter`: two panes that the user resizes, without a title or a close button.
- `modal-dialog`: for a task that must finish before the user continues.
