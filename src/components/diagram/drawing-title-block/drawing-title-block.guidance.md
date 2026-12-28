## When to use

- Close a drawing that is reviewed, approved or printed, such as a `diagram-canvas`.

## When not to use

- The title of a document: use `document-title-block`.
- The title of a page: use `page-title`.

## Content rules

1. Status is one of: Draft, In review, Approved, Superseded.
2. The date is the approval date for an approved sheet, in the form "October 28, 2026".
3. The sheet is "1 of 1" or "2 of 3".
4. Do not draw the company logo. The consumer supplies it in the logo slot.

## Accessibility

- 1.1.1 Non-text content: the drawing has `role="img"` and an `aria-label` that summarizes it, and a text description follows it.
- 1.4.1 Use of color: the meaning of the element is carried by its shape, its line style, and its text label. Color never carries it alone.
- 1.4.11 Non-text contrast: lines that carry meaning meet 3:1 against `color.background.canvas` in both modes. Node borders use `color.border.default`; the node fill and the label carry the shape.
- 1.4.3 Contrast (minimum): label text meets 4.5:1 in both modes.
- 1.3.1 Info and relationships: the fields are a description list.
- ARIA pattern: none. The element is part of a static drawing.

## Related items

- `divider`: its brand look is the stripes.
- `document-title-block`.
- `diagram-canvas`.
