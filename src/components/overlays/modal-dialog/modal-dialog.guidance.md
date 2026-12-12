## When to use

- Collect a few fields for one task without leaving the page, such as "Request access to storefront-prod".
- Show details that the user must read before continuing.
- Hold the actions for a task that is started from a button.

## When not to use

- The user must confirm one action: use `confirmation-dialog`.
- The content is a task of several steps or more than about 6 fields: use a page.
- The message is for information only and needs no decision: use `alert-banner` or `toast`.
- The content explains one control: use `tooltip` or `popover`.
- The content is a list of actions for one item: use `dropdown-menu`.

## Content rules

1. Write the heading as the task: "Request access to storefront-prod". Do not write "Dialog" or "Are you sure?".
2. Start footer button labels with a verb and name the result: "Request access", "Save changes".
3. Put the main action last in reading order, at the inline end. Put Cancel before it.
4. Use sentence case and no final period in the heading and the buttons.
5. Keep the body short. If the body needs more than 2 screens at 390 px wide, use a page.

## Accessibility

- 2.1.2 No keyboard trap: Escape and the close button leave the dialog.
- 2.4.3 Focus order: focus moves into the dialog on open and returns to the opener on close.
- 2.4.7 Focus visible: every control, the heading, and a scrolling body show the focus ring.
- 1.4.10 Reflow: the window fills the screen in the narrow range and the body scrolls, with no horizontal scrolling at 320 px.
- 1.4.3 Contrast (minimum): text meets 4.5:1 on the surface and the footer in both modes.
- 2.5.8 Target size (minimum): the close button is 40 px by 40 px.
- 4.1.2 Name, role, value: the dialog role with `aria-modal`, named by the heading.
- ARIA pattern: Dialog (Modal) and Alert and Message Dialog (WAI-ARIA Authoring Practices).

## Related items

- `confirmation-dialog`: a dialog that asks the user to confirm one action.
- `button`: opens the dialog and holds its actions.
- `form-field`, `text-input`: the fields inside a dialog form.
- `toast`: reports the result after the dialog closes.
