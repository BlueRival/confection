## When to use

- Confirm an action that deletes data or cannot be undone, such as "Delete project storefront-prod".
- Confirm an action that affects other people, such as removing a person's access.
- Confirm an action that costs money, such as turning on a paid service.
- Require typed confirmation for an action that destroys a large amount of work.

## When not to use

- The user can undo the action: do the action and show a `toast` with an Undo action, for at least 10 seconds.
- The dialog needs fields other than a confirmation text: use `modal-dialog`.
- The action is routine and low risk, such as saving: do the action with no confirmation.
- The message only informs the user: use `alert-banner` or `toast`.

## Content rules

1. Write the heading as a question that names the action and the object: "Delete project storefront-prod?".
2. State the consequence in the message, with real counts: what is deleted, who is affected, and whether it can be undone and for how long.
3. Name the confirm button after the action: "Delete project". Never use "OK", "Yes", or "Confirm". Use `variant="destructive"` for an action that deletes or removes, and `variant="warning"` for one with other effects to think about, such as a charge or an email to many people.
4. Use "Cancel" for the cancel button.
5. Use `require-text` for the most severe actions, such as deleting a production project. Ask for a value that the user can read on the page, such as the project ID.
6. After the action, move the focus to the next item of the list, so it is not lost.
7. Use sentence case, plain language, and no exclamation marks.

## Accessibility

- 2.1.2 No keyboard trap: Escape and the cancel button leave the dialog.
- 2.4.3 Focus order: focus starts on the least harmful control and returns to the opener on close.
- 1.4.1 Use of color: the warning and the destructive variant use an icon and a button label that names the action, in addition to the color.
- 3.3.4 Error prevention (legal, financial, data): the dialog gives the user a chance to review and reverse a deletion.
- 3.3.2 Labels or instructions: the text field has a label and a hint that state what to type and when the button turns on.
- 4.1.2 Name, role, value: role `alertdialog`, named by the heading and described by the body.
- 2.5.8 Target size (minimum): buttons are 40 px tall.
- ARIA pattern: Alert and Message Dialog (WAI-ARIA Authoring Practices).

## Related items

- `modal-dialog`: the window this item is built on.
- `button`: the cancel and confirm buttons. The trigger is a secondary button, and the colored one is in the dialog.
- `text-input`: the field for `require-text`.
- `toast`: offers Undo for actions that do not need a confirmation.
