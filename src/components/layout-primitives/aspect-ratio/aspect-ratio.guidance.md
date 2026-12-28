## When to use

- Hold a map, a frame from another site, a drawing, or anything else that has no height of its own.
- Keep the page from moving while the content loads: the box has its height from the start.
- Give a row of different contents the same shape.

## When not to use

- A picture with a caption, corners or a border: use `image`. It has the same shapes.
- A video with a title and a transcript: use `video-embed`. It has the same shapes.
- Text, a form, or a card. Text that is longer than the box is cut off, above all when a reader makes it larger.
- A chart of this library: it sets its own height with `size`.

## Content rules

1. Put one element in the box. It takes the whole width and height.
2. Choose the shape by the content: 16x9 for a video or a map, 1x1 for a picture of a product, 9x16 for a video made on a phone.
3. Use one shape for all boxes in a row.
4. Use `fit="contain"` when the edges of a picture matter, as in a drawing with labels. A picture that only sets a mood can be cut with `cover`.
5. An `svg` cuts or fits itself by its own `preserveAspectRatio`: `slice` fills the box, and `meet` shows all of it.

## Accessibility

- 1.1.1 Non-text content: the content brings its own name: an `alt` on a picture, a `title` on a frame.
- 1.4.4 Resize text: the box does not grow with text, so it holds none of the text of the page.
- 1.4.10 Reflow: the box is as wide as its place, so it never makes the page scroll sideways.
- ARIA pattern: none. The element is a layout and says nothing itself.

## Related items

- `image`: a picture with a caption, corners, and a border.
- `video-embed`: a video with its title, its description, and its transcript.
- `grid`: places several boxes in equal columns.
