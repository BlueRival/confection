## When to use

- Show a photograph or an illustration in page content, such as a photo of a state park for a program page.
- Show an image in a card, a news item, or a gallery, where several images need the same shape.

## When not to use

- The picture is a chart or a diagram: use the chart or diagram items, which carry data and text alternatives.
- The picture is a logo: use the logo items.
- The picture is a small symbol that sits in text: use `icon`.
- The image needs a visible caption that belongs to it as a unit with a credit line: use `figure-and-caption`.

## Content rules

1. Every picture between the tags has an `alt` attribute. The tag has no alt attribute of its own. The alt text states what the image shows and why it is there, in 1 sentence under 125 characters: "Maroon Bells peaks above Maroon Lake at sunrise".
2. Use empty alt text (`alt=""`) for an image that only decorates the page.
3. Do not start alt text with "Image of" or "Photo of". Do not repeat the caption.
4. The caption is the `caption` attribute. It names the subject, the place or the date, and the credit: "The Example Company office in New York. Photo: Example Company Communications."
5. Do not place text inside the image. Put the text in the page.
6. Choose the ratio by the layout. Use one ratio for all images in a group.

## Accessibility

- 1.1.1 Non-text content: every image carries alt text, or empty alt text when it is decoration.
- 1.4.5 Images of text: an image does not carry text that the page needs.
- 1.4.11 Non-text contrast: the framed variant gives a boundary of 3:1 when the image edge is pale. The border itself is decoration.
- 1.4.10 Reflow: the frame scales with its container and never needs sideways scrolling.
- ARIA pattern: none. An inline `svg` image has `role="img"` and an `aria-label`.

## Related items

- `figure-and-caption`: an image with a caption and a credit as one unit.
- `card`: holds an image in the `media` part.
- `icon`: small symbols.
- `grid`: lays out several images.
- `aspect-ratio`: keeps the shape of any other content.
