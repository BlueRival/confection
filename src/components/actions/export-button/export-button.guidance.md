## When to use

- A table, a report, or a list can be saved as CSV, Excel, or PDF.
- The file takes time to prepare and the user needs to know that work started.

## When not to use

- The user downloads a fixed file such as a form: use a `link` with the download icon.
- The user copies one value: use `button` with `copy-value`.
- The page has other actions in the same menu: use `dropdown-menu` or `split-button`.

## Content rules

1. The label is "Export". With 1 format it names the format: "Export CSV".
2. Format names are the file type and the extension: "CSV (.csv)".
3. Tell the user when the file is ready, in a `toast` or on the page.

## Accessibility

- 1.4.3 Contrast (minimum): button and item text meet 4.5:1 in every state, in both modes.
- 2.1.1 Keyboard: every action works from the keyboard.
- 2.4.3 Focus order: focus moves into the menu on open and returns to the button.
- 2.4.7 Focus visible: the ring meets 3:1.
- 2.5.8 Target size (minimum): the button and every item are at least 32 px tall; the default is 40 px.
- 4.1.2 Name, role, value: with 2 or more formats the button sets `aria-haspopup="menu"`, `aria-expanded`, and `aria-controls`. While loading it sets `aria-busy="true"` and a hidden text "Preparing export".
- 4.1.3 Status messages: "Preparing export" goes through `live-region-announcer`.

## Related items

- `split-button`: the menu pattern it shares.
- `live-region-announcer`: announces the loading state.
- `toast`: tells the user the file is ready.
- `data-table`: the usual place for an export button.
- `dropdown-menu`: a menu of other actions.
