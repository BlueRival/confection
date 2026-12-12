## When to use

- Name a form field, a switch, or a group of options.
- Name a value in a pair, such as "Billing account" above its value.
- Style the text inside a tag or a badge.

## When not to use

- A short uppercase line above a title: use `eyebrow-label`.
- Explanation of a field: use `helper-text`.
- A title of a section: use `section-heading` or `subheading`.
- A sentence of 5 or more words: use `body-text`.

## Content rules

1. Write the label in sentence case with no final period or colon: "Project ID".
2. Name the thing in 1 to 5 words. Move any explanation to `helper-text`.
3. A label for a field is a `label` element tied to its field with `for`.
4. Do not mark a required field with color alone. Write "(required)" or "(optional)" after the label.

## Accessibility

- 1.3.1 Info and relationships: a field label is a `label` element with `for`. A label for a group is the `legend` of a `fieldset`.
- 3.3.2 Labels or instructions: every control has a visible label.
- 1.4.3 Contrast (minimum): `color.text.primary` meets 4.5:1 on `color.background.canvas` and `color.background.surface` in both modes.
- ARIA pattern: none.

## Related items

- `helper-text`: explains the field that the label names.
- `eyebrow-label`: uppercase line above a title.
- `tag`, `badge`: items whose text uses this style.
- `key-value-list`: pairs a label with its value.
