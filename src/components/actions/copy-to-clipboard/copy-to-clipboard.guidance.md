## When to use

- A user needs to paste a value somewhere else, such as a project ID, a billing account ID, a command, or an API endpoint.
- A value is long or easy to mistype.

## When not to use

- The user should read and edit the value: use `text-input`.
- The user copies a whole document or table: use `export-button`.
- The value is a secret that the user should not place on a clipboard.

## Content rules

1. The label starts with a verb and names the object: "Copy project ID", "Copy endpoint". An icon-only button has the same text as its accessible name.
2. The states read "Copied" and "Could not copy". They are not changed.
3. Show the value exactly as it is copied. Do not shorten it with an ellipsis.
4. Use sentence case and no final period.

## Accessibility

- 1.4.1 Use of color: the copied and failed states change the icon and the label.
- 1.4.3 Contrast (minimum): label and value text meet 4.5:1 in every state, in both modes.
- 2.1.1 Keyboard: the button works with Enter and Space.
- 2.4.7 Focus visible: the focus ring meets 3:1.
- 2.5.8 Target size (minimum): the button is at least 32 px; the default is 40 px.
- 4.1.2 Name, role, value: a native `button` with a name that names the object.
- 4.1.3 Status messages: "Copied" and "Could not copy" go through `live-region-announcer`.

## Related items

- `live-region-announcer`: announces the result.
- `button`: the button is a `button`.
- `export-button`: copies a whole view as a file.
- `code-block`: shows a longer command.
