## When to use

- Name a command, a flag, or a file, such as `backend.tf`.
- Name a project ID, a role, or a resource name exactly as the reader types it.
- Show a value the reader enters in a field.

## When not to use

- The code is more than one line, or the reader copies it: use `code-block`.
- The text is a product name or a term: use plain text.
- The text is emphasis: use strong or italic text.

## Content rules

1. Write the literal exactly as the reader types it, including case.
2. Do not put a final period or comma inside the code.
3. Keep each span under 60 characters. Use `code-block` for anything longer.
4. Do not put a link inside inline code.

## Accessibility

- 1.4.3 Contrast (minimum): text meets 4.5:1 on `color.background.surface-subtle` in both modes.
- 1.4.4 Resize text: the size is relative to the surrounding text.
- 1.4.10 Reflow: long values wrap, so nothing scrolls sideways.
- ARIA pattern: none.

## Related items

- `code-block`: multiline code.
- `paragraph`: styles `code` inside a paragraph.
- `body-text`: the text style around the code.
