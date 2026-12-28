## When to use

- Submit a form or a step of a form.
- Start an action on the current page, such as saving, exporting, or opening a dialog.
- Give the main next step of a page a clear target. A page has at most 1 primary button per task.
- With `show="icon"`: a toolbar, a card header, or a table row has an action and no room for a label, and the icon is a symbol that users know, such as close, download, edit, or filter.
- With `toggle`: turn one thing on and off, such as "Watch storefront-prod".
- With `copy-value` or `copy-from`: a user needs a value somewhere else, such as a project ID, a command, or an API endpoint, and it is long or easy to mistype.

## When not to use

- The action goes to another page and does nothing else: use `link`. A button with `href` is allowed only for a call to action that starts a task, such as "Request a project".
- The user chooses 1 of several modes or choices: use `button-group` with `selection`, or `radio-group`.
- The action opens a list of actions: use `dropdown-menu`.
- The action is one of several related actions in a toolbar: use `button-group`.
- The icon is not a symbol that users know, or there is room for a label: show the label.
- The value to copy is a secret that does not belong on a clipboard, or a whole table: use `combo-button` with a list of file formats for the table.

## Content rules

1. Start the label with a verb and name the result: "Submit request", "Export CSV", "Delete project".
2. Use sentence case and no final period. Keep the label to 1 to 4 words, or to 6 when only the icon shows.
3. Do not use "Click here", "OK", or "Yes". Name the action. Do not use "Icon", "Button", or the name of the icon.
4. A destructive button names what it deletes: "Delete project", not only "Delete". Use a warning button for other actions with effects to think about, such as a charge.
5. A button that shows only an icon has a `label` that names the action and the object: "Edit budget", "Copy link to the finding".
6. The label of a toggle does not change when the state changes.
7. A count on the button is the number of items that wait, such as unread messages. Show 99+ for larger counts, and no count for 0. Use the dot when the number does not matter.
8. The badge label says what the count or the dot means in 1 to 3 words: "3 unread", "new version".
9. A button that copies names the object: "Copy project ID", "Copy endpoint". Show the value beside it exactly as it is copied, never shortened. The results read "Copied" and "Could not copy".

## Accessibility

- 1.1.1 Non-text content: an icon has no meaning of its own. The label is the text alternative.
- 1.4.1 Use of color: a toggle that is on has a heavier border and a filled surface.
- 1.4.1 Use of color: the result of a copy changes the icon and the label as well as the color.
- 1.4.3 Contrast (minimum): the label meets 4.5:1 on each surface and state in both modes.
- 1.4.11 Non-text contrast: an icon meets 3:1 against its surface. The secondary border is decoration; the label or the icon, and the surface, identify the control.
- 2.1.1 Keyboard: the button works with Tab, Enter, and Space.
- 2.4.7 Focus visible: the focus ring meets 3:1 against the canvas in both modes.
- 2.5.8 Target size (minimum): every size is 32 px or taller and at least as wide as it is tall.
- 4.1.2 Name, role, value: the native `button` or `a` gives the role. `aria-label` gives the name when `label` is set, with the meaning of the count or the dot after it. A toggle sets `aria-pressed`. A disabled button that shows only an icon stays focusable and sets `aria-disabled`.
- 4.1.3 Status messages: the result of a copy is announced through `live-region-announcer`.
- ARIA pattern: Button (WAI-ARIA Authoring Practices), including the toggle button. Loading sets `aria-busy="true"` and `aria-disabled="true"`.

## Related items

- `link`: goes to another page.
- `tooltip`: shows the label of a button with only an icon.
- `button-group`, `combo-button`: related actions together.
- `dropdown-menu`: a button that opens a list of actions.
- `code-block`: shows code with a button that copies it.
- `confirmation-dialog`: confirms an action that deletes, or has other effects to think about.
- `form-field`: the fields a submit button sends.
