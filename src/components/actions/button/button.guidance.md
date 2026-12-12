## When to use

- Submit a form or a step of a form.
- Start an action on the current page, such as saving, exporting, or opening a dialog.
- Give the main next step of a page a clear target. A page has at most 1 primary button per task.

## When not to use

- The action goes to another page and does nothing else: use `link`. A button with `href` is allowed only for a call to action that starts a task, such as "Request a project".
- The action is one of a set of choices that stay selected: use `segmented-control` or `radio-group`.
- The action has no visible text and the meaning is a common symbol: use `icon-button`.
- The action is one of several related actions in a toolbar: use `button-group`.

## Content rules

1. Start the label with a verb and name the result: "Submit request", "Export CSV", "Delete project".
2. Use sentence case and no final period. Keep the label to 1 to 4 words.
3. Do not use "Click here", "OK", or "Yes". Name the action.
4. A warning button names what it deletes: "Delete project", not only "Delete".
5. An icon-only button has an accessible name that states the action: "Project settings".

## Accessibility

- 2.1.1 Keyboard: the button works with Tab, Enter, and Space.
- 2.4.7 Focus visible: the focus ring meets 3:1 against the canvas in both modes.
- 2.5.8 Target size (minimum): every size is 32 px or taller and at least as wide as it is tall.
- 1.4.3 Contrast (minimum): the label meets 4.5:1 on each surface and state in both modes.
- 1.4.11 Non-text contrast: the secondary border is decoration; the label and surface identify the control.
- 4.1.2 Name, role, value: the native `button` or `a` gives the role. An icon-only button sets `aria-label`.
- ARIA pattern: Button (WAI-ARIA Authoring Practices). Loading sets `aria-busy="true"` and `aria-disabled="true"`.

## Related items

- `link`: goes to another page.
- `icon-button`: a button with only an icon.
- `button-group`, `split-button`: related actions together.
- `confirmation-dialog`: confirms a warning action.
- `form-field`: the fields a submit button sends.
