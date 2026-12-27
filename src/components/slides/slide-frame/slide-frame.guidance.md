## When to use

- Draw every slide layout. Each slide layout adds its own classes to the frame and arranges only its body.
- Show a slide on screen, in an HTML slide deck, or in a print export.

## When not to use

- A web page or a report page: use the page layouts and `document-title-block`.
- A single title area with no canvas: use `slide-title`.
- A footer alone: use `slide-footer`.

## Content rules

1. The title states the point of the slide in sentence case, with no final period and at most 10 words.
2. The eyebrow is 1 to 4 words. The lead is one sentence of 20 words or fewer.
3. The band is on every frame, at the top edge, and nowhere else on the slide.
4. A slide has one title. A slide with an eyebrow has a title of 1 line.
5. Body text is 18 px or larger. The source line and the footer are smaller and hold nothing the audience needs.

## Accessibility

- 1.3.1 Info and relationships: the frame is a `section` that is labelled by its title. The title is an `h2` in a deck page that has its own `h1`.
- 1.4.3 Contrast (minimum): every text color meets 4.5:1 on its surface in both modes, including the Brand variant.
- 1.4.4 Resize text: the body text stays readable at 200 percent because the frame grows taller below 800 px.
- 1.1.1 Non-text content: the brand band is decoration and carries `aria-hidden="true"`.
- ARIA pattern: none.

## Related items

- `slide-title`: the title area, shown on its own.
- `slide-footer`: the footer row of the frame.
- `slide-eyebrow`, `slide-source-line`, `slide-number`: the small parts of the frame.
- `divider`: its brand look is the band at the top edge.
