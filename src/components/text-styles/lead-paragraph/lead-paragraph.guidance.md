## When to use

- Summarize a page or a section in 1 to 3 sentences, directly under its title.
- Open a report or a guide with the outcome the reader needs.

## When not to use

- Any paragraph after the first one: use `body-text`.
- Small supporting text under a figure or table: use `caption-text`.
- A short phrase above a title: use `eyebrow-label`.

## Content rules

1. The first sentence states the point: the outcome, the decision, or what the page covers.
2. The paragraph is under 40 words and has no more than 3 sentences.
3. The paragraph contains no links that the rest of the page needs, because readers skim it.
4. A page has 1 lead paragraph, directly under the page title.

## Accessibility

- 1.3.1 Info and relationships: the lead paragraph is a paragraph element.
- 1.4.3 Contrast (minimum): `color.text.secondary` meets 4.5:1 on `color.background.canvas` and `color.background.surface` in both modes.
- 1.4.8 Visual presentation (AAA): lines are limited to 80 characters or fewer.
- 1.4.4 Resize text: the paragraph reflows at 200 percent text.
- ARIA pattern: none.

## Related items

- `page-title`: the title above the lead paragraph.
- `body-text`: the style of every paragraph that follows.
- `paragraph`: the content element that adds spacing and inline styles to a lead paragraph.
