## When to use

- Describe a figure, a chart, or a table, such as "Figure 2. Monthly cloud spend, July to October 2026."
- State the source of a figure or a data set, such as "Source: Cloud Billing export."
- Show a note that supports the content above it, such as a footnote.

## When not to use

- Text that a reader needs in order to complete a task: use `body-text`, because captions are small.
- Help for a form field: use `helper-text`.
- A short uppercase line above a title: use `eyebrow-label`.

## Content rules

1. The caption states what the figure shows, in 1 or 2 sentences.
2. A source follows the description: "Source: Cloud Billing export, October 2026."
3. Information that a chart needs in order to be understood belongs in the chart or in `body-text`.

## Accessibility

- 1.3.1 Info and relationships: a caption inside a figure is a `figcaption` element, which ties it to its figure.
- 1.4.3 Contrast (minimum): `color.text.secondary` meets 4.5:1 on `color.background.canvas` and `color.background.surface` in both modes.
- 1.4.4 Resize text: the text is 13px at 100 percent and reflows at 200 percent.
- ARIA pattern: none.

## Related items

- `figure-and-caption`: a figure whose caption uses this style.
- `body-text`: the style for text that readers need.
- `helper-text`: help text for form fields.
