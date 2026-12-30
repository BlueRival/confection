## When to use

- Name a key that the reader presses: "Press Esc to close".
- Show the keyboard shortcut of an action in help text.

## When not to use

- The text is something the reader types, such as a command or a value: use `inline-code`.
- The text names a button on the screen. Use bold text, or the words of the button.

## Content rules

1. Use the name that is printed on the key: "Ctrl", "Esc", "Tab".
2. Give each key its own key cap, and put a plus sign between keys that are pressed together.
3. Name the keys of every kind of keyboard the readers have, such as "Ctrl" and "Command".
4. Give a key that is shown as a symbol its name in hidden text, as the arrow keys in the sample.
5. Write a single letter as a capital. Name "Shift" only when the reader must press it.

## Accessibility

- 1.3.1 Info and relationships: the key is a native `kbd` element.
- 1.4.3 Contrast (minimum): the text meets 4.5:1 in both modes.
- 1.4.4 Resize text: the size is relative to the text around it.
- 2.1.4 Character key shortcuts: a shortcut that is one letter alone needs a way to turn it off.
- ARIA pattern: none.

## Related items

- `inline-code`: a command, a file name, or a value.
- `combobox`: in a `modal-dialog` it is a command palette, which a shortcut opens.
