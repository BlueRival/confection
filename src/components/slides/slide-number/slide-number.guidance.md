## When to use

- Number every slide of a deck after the title slide.
- Place it at the end of the slide footer.

## When not to use

- The page of a printed document: use `page-number`.
- The number of a section: use `section`, which numbers itself.
- The title slide: it shows no number.

## Content rules

1. Numbering starts at 2 on the slide after the title slide.
2. The short form is the number alone. The form with a total reads "7 of 24".
3. The number is right aligned at the right edge of the safe area, 224 px wide at most.

## Accessibility

- 1.4.3 Contrast (minimum): `color.text.secondary` meets 4.5:1 on `color.background.surface`, and `color.text.on-brand` meets 4.5:1 on `color.background.brand`, in both modes.
- 1.4.4 Resize text: not applicable to the fixed canvas.
- The form with a total reads as a sentence: "7 of 24".
- ARIA pattern: none.

## Related items

- `slide-footer`: holds the number.
- `page-number`: the equivalent for a printed page.
- The examples "Content slide" and "Metrics slide": slides that hold it.
