## When to use

- Close every slide of a deck after the title slide.
- Identify the deck on a slide that is shared as a single image.

## When not to use

- The title slide, which has no footer.
- The source of a figure: use `slide-source-line`.
- The footer of a web page: use `page-footer-block`.

## Content rules

1. The deck name is at most 40 characters and is the same on every slide.
2. The footer shows the logo slot, the deck name, and the number, in this order.
3. The closing slide has no footer logo, because its logo slot sits above.
4. The footer text is 14 pt and holds nothing the audience needs to read.

## Accessibility

- 1.3.2 Meaningful sequence: the footer is last in the reading order of the slide.
- 1.4.3 Contrast (minimum): `color.text.secondary` meets 4.5:1 on `color.background.surface`, and `color.text.on-brand` meets 4.5:1 on `color.background.brand`, in both modes.
- 1.1.1 Non-text content: the logo has the alternative text supplied with the file.
- ARIA pattern: none.

## Related items

- `slide-number`: the number at the end.
- `slide-source-line`: the line above the footer.
- `slide-title`: the title area at the top.
