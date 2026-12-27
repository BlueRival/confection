## When to use

- Show a command that a reader runs in a terminal, such as a `gcloud` command.
- Show a configuration or a Terraform snippet that a reader copies into a file.
- Show a sample of JSON or a log line.
- Show a file of a project, with its name in the header. Show one file in one block: never two kinds of code in one block, and a command in its own block, apart from the file it changes.

- Show a short command inside a card, a dialog or a step, where a header and a frame are too much: use `bare`. The copy button lies over the top corner, and a long line scrolls out from under it.

## When not to use

- The code is a short term inside a sentence: use `inline-code`.
- The content is tabular: use `table`.
- The content is a diagram: use a figure.

## Content rules

1. Show one task per block. Do not mix commands and their output. Put output in a separate block.
2. Do not include a shell prompt character, so a copied command runs as is.
3. Use placeholders in plain text that name the value, such as `PROJECT_ID`, and explain them in the text before the block.
4. Do not use real credentials, keys, or tokens.
5. Write the language label as the language is written: "Shell", "Terraform", "JSON", "HTML", "TypeScript".
6. Show one file in a block, and name it with the file name. Never mix two kinds of code in one block, such as a page and its script, or a file and the command that runs it.

## Accessibility

- 2.1.1 Keyboard: the scroll region takes focus, and the copy button and `toggle` are native buttons.
- 4.1.2 Name, role, value: `toggle` carries `aria-expanded` and `aria-controls`, which names the scroll region.
- 4.1.3 Status messages: "Copied" and "Could not copy" are announced through `live-region-announcer`.
- 1.4.3 Contrast (minimum): code text and every color of a piece meet 4.5:1 on `color.background.surface-sunken` in both modes.
- 1.4.10 Reflow: the block scrolls inside itself, so the page does not scroll in 2 directions. This is the allowed exception for code.
- 2.5.8 Target size (minimum): the copy button is at least 24 by 24 px (`size.target.min`).
- ARIA pattern: none for the block. The button follows `button`.

## Related items

- `inline-code`: code inside a sentence.
- `plain-text`: a log, a message, or other text that is no code and keeps its line breaks.
- `button`: the copy button, and the way to copy one value outside a block of code.
- `icon`: the copy icon.
