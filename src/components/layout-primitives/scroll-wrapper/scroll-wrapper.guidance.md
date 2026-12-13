## When to use

- A wide chart, diagram, or code sample that cannot reflow at 320 CSS pixels.
- A table that has no scrolling frame of its own.
- Content with a fixed width, such as a 600 px email preview.

## When not to use

- A table from `table` or `data-table`: those items contain their own scrolling frame.
- Content that can reflow, such as paragraphs and lists: let it wrap.
- A page that scrolls sideways as a whole: fix the page. Only a region of content scrolls sideways.
- Content that scrolls vertically: give the region a height and use a page layout for it.

## Content rules

1. The label names what scrolls, in sentence case: "Monthly cloud spend by account, July 2025 to October 2026".
2. Do not write "scroll" or "swipe" in the label. The shadows and the focus ring show that the region scrolls.
3. Put the most important content at the start edge, where the region begins.

## Accessibility

- 1.4.10 Reflow: content that cannot reflow, such as a table, a chart, or a diagram in 2 dimensions, is an exception. The region scrolls in 1 direction only.
- 2.1.1 Keyboard: the scroller is focusable with `tabindex="0"`, so a keyboard user can reach all of its content.
- 4.1.2 Name, role, value: the scroller has `role="region"` and a name from `aria-labelledby` (the `label` part) or the `hidden-label` attribute.
- 2.4.7 Focus visible: the focus ring shows inside the edge of the scroller.
- 1.4.11 Non-text contrast: the shadows are decoration. The scroll position is also available to assistive technology.
- ARIA pattern: none. A region landmark with a name.

## Related items

- `table`, `data-table`: contain their own scrolling frame and need no wrapper.
- `figure-and-caption`: a figure whose media frame scrolls sideways for a table.
- `caption-text`: the style of the `label` part.
- `stack`: spaces the wrapper from other blocks.
