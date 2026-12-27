## When to use

- One action is used most of the time and 2 to 6 related actions are used sometimes, such as "Save request" with "Save as draft". The main part acts at once.
- One action always needs a choice first, such as "Export" with a list of file formats. Set `menu-only`: the whole button opens the menu.

## When not to use

- The actions are not ways to do one thing: use `dropdown-menu`.
- There are 2 actions that fit on the screen: use `button-group`.
- The user chooses a value for a field: use `select`.
- There is only one way to do it, such as one file format: use `button`.

## Content rules

1. The label starts with a verb: "Save request", "Export".
2. Each item names a variation of the main action: "Save as draft", "CSV (.csv)".
3. Use sentence case, no final period, and 1 to 4 words.
4. Use at most 7 items. Put destructive items last, below a divider.
5. A destructive item opens a `confirmation-dialog`.
6. When the work takes time, set `loading`, and say what happens in `loading-label`: "Preparing the file". Say when it is done in a `toast` or on the page.

## Accessibility

- 1.4.3 Contrast (minimum): button and item text meet 4.5:1 in every state, in both modes.
- 2.1.1 Keyboard: every action works from the keyboard. Arrow down and arrow up open the menu.
- 2.4.3 Focus order: focus moves into the menu on open and returns to the button that opened it.
- 2.4.7 Focus visible: each button shows its own ring. The focused button is raised above its neighbor.
- 2.5.8 Target size (minimum): both buttons and every item are at least 32 px tall; the default is 40 px.
- 4.1.2 Name, role, value: the button that opens the menu sets `aria-haspopup="menu"`, `aria-expanded` and `aria-controls`. The arrow has the name "More actions". A disabled item sets `aria-disabled`. While loading the main part sets `aria-busy="true"`.
- 4.1.3 Status messages: the start of the work goes through `live-region-announcer`.
- ARIA pattern: Menu Button (WAI-ARIA Authoring Practices).

## Related items

- `dropdown-menu`: a menu with no main action. The combo button has the same menu.
- `button`, `button-group`: the buttons it joins.
- `confirmation-dialog`: confirms a destructive item.
- `data-table`: the usual place for a button that exports.
