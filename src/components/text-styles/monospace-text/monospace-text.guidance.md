## When to use

- Show a project ID, a resource name, a bucket path, a service account address, or a hash.
- Show a command or a flag, such as `gcloud billing projects list`.
- Show a value whose characters the reader must read one by one.

## When not to use

- A multi-line code sample: use `code-block`.
- Code inside a sentence of running text: use inline code in `paragraph`.
- A number in a table column: use `table` with a `numeric` column.
- A name that has no exact spelling, such as an account name: use `body-text`.

## Content rules

1. Show the value exactly as the system spells it, with its own capitalization and punctuation.
2. Do not add quotation marks around the value. The font marks it as literal.
3. Put a trailing period outside the value. In a sentence, write "The bucket is gs://exports-prod/2026/." only when the period is not part of the path. Prefer to end the sentence before the value.
4. Do not use monospace text for emphasis.

## Accessibility

- 1.4.3 Contrast (minimum): `color.text.primary` meets 4.5:1 on `color.background.canvas` and `color.background.surface` in both modes.
- 1.4.4 Resize text: the text is 14px at 100 percent and reflows at 200 percent. Long values break so that nothing scrolls sideways at 320 CSS pixels (1.4.10).
- 1.3.1 Info and relationships: use a `code` element for a literal value, or a `span` when the value is a name.
- ARIA pattern: none.

## Related items

- `paragraph`: inline code inside running text.
- `code-block`: multi-line code.
- `numeric-text`: aligned digits for numbers.
