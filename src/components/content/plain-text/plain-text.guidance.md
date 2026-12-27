## When to use

- Show text whose spaces and line breaks carry meaning: a log, the output of a command, a table made of characters, a poem.
- Show a message exactly as a person typed it, such as the text of an email or a support request.

## When not to use

- The text is code, or a command to copy: use `code-block`.
- The text is a short term inside a sentence: use `inline-code`.
- The spaces and line breaks do not matter: use `paragraph`.
- The rows and columns are data of your own: use `table`, which a screen reader can read by row and column.

## Content rules

1. Set `wrap` for text that people wrote, such as a message. Leave it out for columns and logs, which lose their alignment when a line wraps.
2. Give text that can scroll a `label` that says what it is: "Log of the last backup".
3. Set `bordered` where the text needs a clear start and end, such as a quoted message between paragraphs.

## Accessibility

- 1.4.10 Reflow: the text scrolls inside itself, so the page does not scroll in 2 directions. With `wrap` nothing scrolls sideways.
- 2.1.1 Keyboard: text that scrolls takes the focus, so the arrow keys can scroll it. Text that fits is not a stop of the Tab key.
- 2.4.7 Focus visible: the focus ring lies around the text.
- 4.1.2 Name, role, value: `label` names the text, which is then a region.
- ARIA pattern: none.

## Related items

- `code-block`: code, with a copy button, a file name and colors.
- `inline-code`: a literal inside a sentence.
- `table`: data in rows and columns.
