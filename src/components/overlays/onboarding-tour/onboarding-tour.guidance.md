## When to use

Use a tour rarely. A tour is correct only when all of these are true:

- The screen has a new feature that users cannot discover from its labels, such as a new "Budget alerts" panel on the project page.
- The tour has 3 to 6 steps, and each step points to one element that is on the screen.
- The user starts the tour, or the screen is visited for the first time and the consumer stores that the tour was dismissed.

Rules for starting a tour:

1. A tour is started by the user, with a control labelled "Take a tour", or on the first visit to the screen only.
2. The consumer owns the stored dismissal. The component does not store anything. After a tour completes or is skipped, the consumer stores that fact and never starts the tour again on its own.
3. Never start a tour automatically for a returning user.
4. Show at most 1 tour for each feature release.

## When not to use

- The user is doing a required task, such as renewing a plan or placing an order: never interrupt it with a tour.
- The tour would explain a form: use hint text, `form-field`, and plain labels.
- The content is one tip for one control: use `popover` or `tooltip`.
- The content is help the user may need at any time: use a help page and a link to it.
- The content is a notice about the service: use `alert-banner`.
- The screen can be understood from its labels. Fix the labels instead.

## Content rules

1. Write each heading as the thing the tip points to: "Budget alerts", "Search projects". Do not write "Welcome!" or "Did you know?".
2. Write the tip in 1 to 3 sentences. Say what the element does and when to use it.
3. Use at most 6 steps. If the feature needs more, it needs a help page.
4. Use sentence case. Buttons read "Skip tour", "Back", "Next", and "Done".
5. Do not repeat the label of the element. Do not write marketing language.

## Accessibility

- 2.1.1 Keyboard: every function works with the keyboard. Escape ends the tour.
- 2.1.2 No keyboard trap: focus is not trapped.
- 2.2.1 Timing adjustable: the tour never advances on a timer.
- 2.4.3 Focus order: focus moves to the panel on each step and returns to the previous element at the end.
- 2.4.7 Focus visible: the buttons and the panel show the focus ring.
- 1.4.1 Use of color: the ring is a thick outline with a separating gap, and the count states the position in words.
- 1.4.3 Contrast (minimum): text meets 4.5:1 on the surface in both modes. The ring meets 3:1 against its surroundings.
- 1.4.10 Reflow: the panel fits a 320 px window with no horizontal scrolling.
- 2.5.8 Target size (minimum): the buttons are at least 32 px by 32 px.
- 4.1.2 Name, role, value: role `dialog` named by the heading and described by the tip. The count is announced politely.
- 4.1.3 Status messages: the count announces each step change.
- ARIA pattern: Dialog (Non-Modal) (WAI-ARIA Authoring Practices).

## Related items

- `popover`: one anchored panel with interactive content.
- `tooltip`: one short label for one control.
- `button`: the "Take a tour" control and the panel buttons.
- `modal-dialog`: a window that blocks the page, which a tour does not.
