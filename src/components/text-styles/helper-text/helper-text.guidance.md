## When to use

- Explain the format a field expects, such as "Use the 12-digit project number from the Cloud Console."
- Add a short note under a heading or a value that the reader may need once.
- Describe the limit or the effect of a setting, such as "Billing alerts go to the project owners."

## When not to use

- Text that a reader needs in order to finish the task: use `body-text`, because helper text is small and muted.
- A description or source for a figure, a table, or a chart: use `caption-text`.
- An error message for a field: use `inline-validation-message`.
- The name of a field or a control: use `label-text`.

## Content rules

1. State the format or the effect in 1 or 2 sentences. Show an example when the format is not obvious: "For example, storefront-prod."
2. Do not repeat the label. If the label says "Project ID", the helper text does not start with "Enter the project ID".
3. End each sentence with a period.
4. Do not put a requirement in helper text that is not also enforced or stated in the label.

## Accessibility

- 1.4.3 Contrast (minimum): `color.text.secondary` meets 4.5:1 on `color.background.canvas` and `color.background.surface` in both modes.
- 1.3.1 Info and relationships: helper text for a field has an id, and the field points to it with `aria-describedby`.
- 1.4.4 Resize text: the text is 14px at 100 percent and reflows at 200 percent.
- ARIA pattern: none.

## Related items

- `caption-text`: small text for figures, tables, and charts.
- `label-text`: the name of the field that the helper text explains.
- `body-text`: the style for text that readers need.
