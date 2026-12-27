## When to use

- Title every slide of a deck with one heading.
- Open a deck with the title slide, which adds a subtitle and a larger share of the canvas.

## When not to use

- The title of a printed report cover: use `document-title-block`.
- The top of a web page: use `page-header-block`.
- A caption or label inside the slide body: use a text style.

## Content rules

1. The title states the point of the slide in sentence case, with no final period and at most 10 words.
2. The eyebrow is 1 to 4 words. The subtitle is one sentence.
3. A slide has one title. The title slide has a subtitle and no body.
4. The band is on every slide that has this item, at the top edge, and nowhere else on the slide.

## Accessibility

- 1.3.1 Info and relationships: the title is the heading of the slide (`h1` in the first slide, `h2` in a deck page that has its own `h1`).
- 1.4.3 Contrast (minimum): every text color meets 4.5:1 on `color.background.surface` in both modes.
- 1.4.4 Resize text: not applicable to the fixed canvas. The deck scales as one unit.
- 1.1.1 Non-text content: the brand band is decoration and carries `aria-hidden="true"`.
- ARIA pattern: none.

## Related items

- `divider`: its brand look is the thick band at the top edge.
- `document-title-block`: the equivalent for a report cover.
- `page-header-block`: the equivalent for a web page.
