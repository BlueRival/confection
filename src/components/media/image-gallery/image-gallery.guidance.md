## When to use

- Show 3 or more pictures of one subject, such as a place, a product, or an event, where the reader may want to look closely at some of them.

## When not to use

- There are 1 or 2 pictures: use `image`.
- The pictures have to be seen in one order, or next to their text: use `image` in the text at the place it belongs to.
- The small pictures are links to other pages: use `card` with `href`.
- The pictures are decoration. Leave them out of the gallery.

## Content rules

1. Set `alt` for every picture. Say what the picture shows in one sentence, and leave out "picture of".
2. Give each picture its own `alt`. Two buttons with the same name cannot be told apart by a screen reader user.
3. Set `label` to say what the pictures are of: "Pictures of the main office".
4. Use `caption` for what the reader cannot see in the picture, such as the date, the place, or the source. Keep it to 2 lines.
5. Set `thumbnail` to a smaller file when the pictures are large, so the list loads fast. The large file then loads when the picture opens.
6. Pick pictures whose subject is near the middle. The list cuts each one to 4:3. The dialog shows all of it.
7. Put the best picture first, and at most about 30 in one gallery.

## Accessibility

- 1.1.1 Non-text content: the `alt` of a picture is also the name of its button.
- 2.1.1 Keyboard: each small picture is a button. In the dialog, the Left and Right arrow keys, Home, and End change the picture, and the two buttons do the same.
- 2.4.3 Focus order: the focus stays on the button that was pressed while the picture changes. When the dialog closes, it goes back to the small picture that opened it.
- 4.1.3 Status messages: after a move, a screen reader says the position and the `alt` of the new picture.
- Motion: pictures never change on their own.
- ARIA pattern: dialog (modal).

## Related items

- `image`: one picture in a frame, with a caption.
- `card` with `href`: a card that leads to another page.
- `masonry`: pictures of different heights side by side, each one whole.
- `modal-dialog`: the dialog the large picture opens in.
