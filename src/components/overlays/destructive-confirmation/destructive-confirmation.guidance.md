## When to use

- Removing, deleting, archiving, revoking, or disabling something, such as a project, a saved view, or a person's access.
- Any action that other people see the effect of, such as removing a group member.
- Any action that starts a charge, such as enabling a paid API on a project.

## When not to use

- Routine saves and edits: do the action with no safeguard.
- A form with unsaved changes: use `modal-dialog` with the choices "Save", "Discard changes", and "Keep editing".
- The user needs to enter data to finish the action: use `modal-dialog`.

## Content rules

1. The dialog heading is a question that names the action and the object: "Delete project storefront-prod?".
2. The message states what is lost and who is affected, with real counts: "The project and its 14 Cloud Run services and 3 Cloud SQL databases are deleted."
3. The message states whether the action can be reversed and for how long: "Google keeps the project for 30 days."
4. The confirm button uses the warning color and the verb and the object of the trigger: "Delete project". Never "OK", "Yes", or "Confirm".
5. The cancel button reads "Cancel".
6. The typed name is the resource's id as the user sees it on the page, shown in the field label: "Type storefront-prod to confirm".
7. The toast message is 1 sentence in the past tense: "Saved view Q4 spend by account removed". The action reads "Undo".
8. Do not use exclamation marks, humor, or the words "permanently" and "forever" unless they are true.

## Accessibility

- 2.1.1 Keyboard: every step works with the keyboard, and Escape cancels.
- 2.2.1 Timing adjustable: an Undo toast stays open for at least 10 seconds, pauses while it has hover or focus, and the same action is available from the page when the toast has closed whenever the system can reverse it.
- 2.4.3 Focus order: focus moves into the dialog, then returns to the trigger on cancel. After a removal, focus moves to the next item, so it is never lost.
- 3.3.4 Error prevention (legal, financial, data): the confirmation step gives the user the chance to reverse or confirm the action.
- 4.1.3 Status messages: the toast is a polite status. A failure is announced as an alert.
- ARIA pattern: Alert dialog (WAI-ARIA Authoring Practices) for the dialog, which `confirmation-dialog` provides.

## Related items

- `confirmation-dialog`: the dialog for levels 2 and 3.
- `toast`: the message and Undo action for level 1.
- `modal-dialog`: a dialog that needs fields.
- `alert-banner`: the failure message.
- `button`: the trigger, as a secondary button. The warning variant is the confirm button of the dialog.
