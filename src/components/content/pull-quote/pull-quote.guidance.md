## When to use

- Highlight one sentence from a long report or article.
- Break up a long page with one strong statement and its speaker.

## When not to use

- The quote appears nowhere else on the page: use `block-quote`.
- The statement is the main finding of a report: use `callout` with the type `insight`.
- The page is short, or the excerpt is longer than 25 words.

## Content rules

1. The excerpt is a sentence from the page, with no change in meaning. It is 25 words or fewer.
2. Do not add quotation marks. The block draws both, in the language of the page.
3. Name the speaker with a role when the excerpt is a spoken statement.
4. Use no more than 1 pull quote for each 800 words of text.
5. Place it between paragraphs, never as the first element of a page.

## Accessibility

- 1.3.1 Info and relationships: the excerpt repeats page text, so the block is hidden from assistive technology with `aria-hidden="true"`. The full text is in the page body.
- 1.4.3 Contrast (minimum): text meets 4.5:1 on the page surface in both modes. The quotation marks are decoration.
- 1.4.4 Resize text: the type scales with the user's text size.
- ARIA pattern: none. Do not put a link inside a hidden pull quote.

## Related items

- `block-quote`: a quotation that appears once.
- `callout`: its type `insight` holds the main finding of a report.
- `heading`: the text style source of the type.
