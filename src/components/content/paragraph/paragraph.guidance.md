## When to use

- Write running text on a page, in a report, or in a guide.
- Include links, inline code, or strong text inside a sentence.

## When not to use

- A list of items: use `unordered-list` or `ordered-list`.
- A quotation: use `block-quote`.
- A standalone code sample: use `code-block`.
- A one-line label or value: use `label-text` or `key-value-list`.

## Content rules

1. A paragraph covers 1 topic in 2 to 5 sentences. Each sentence states 1 idea.
2. Link text names the destination: "Cloud Billing export documentation". It never reads "click here" or "link".
3. Inline code holds literal commands, file names, flags, and values: `gcloud billing projects list`.
4. Strong text marks a phrase the reader must not miss, and appears at most once in a paragraph.

## Accessibility

- 1.3.1 Info and relationships: a paragraph is a `p` element. Strong text is a `strong` element and inline code is a `code` element.
- 1.4.1 Use of color: links are underlined, so color is not the only cue.
- 1.4.3 Contrast (minimum): link, visited, and hover colors meet 4.5:1 on `color.background.canvas` and `color.background.surface` in both modes.
- 2.4.4 Link purpose (in context): link text states the destination.
- 2.4.7 Focus visible: links show the focus ring.
- ARIA pattern: none.

## Related items

- `body-text`, `lead-paragraph`: the text styles a paragraph uses.
- `unordered-list`, `ordered-list`: lists that sit between paragraphs.
- `inline-code`: the standalone code item that inline code in a paragraph matches.
- `stack`: spaces a paragraph from other blocks. Consecutive paragraphs keep their own spacing and need no stack.
