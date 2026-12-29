## When to use

- An icon-only control needs its name shown to sighted users, such as "Project settings" on a gear icon.
- A control or term needs one extra short fact that is not needed to complete the task, such as what a figure includes.
- An abbreviation needs its full form, such as "Fiscal year 2026 runs from January 1, 2026 to December 31, 2026".

## When not to use

- The text is needed to complete the task, such as a format rule or a requirement: use the `hint` of `form-field`.
- The text holds a link, a button, or any other interactive content: use `popover` or `modal-dialog`.
- The text is longer than 1 or 2 short sentences: show it on the page.
- The text is an error or a status: use `inline-validation-message`, `alert-banner`, or `toast`.
- The trigger is not focusable and has no keyboard action. Make the trigger a button or a link first.
- The user opens the text by activating a control: use `dropdown-menu` for actions or `popover` for content.

## Content rules

1. Write 1 short sentence or a phrase, at most 80 characters. Use sentence case.
2. Do not end a phrase with a period. End a full sentence with a period.
3. Do not repeat the visible label of the trigger. An icon-only trigger is the exception: the tooltip shows its name.
4. Do not put required information in a tooltip. A user on a touch screen or a screen magnifier may never see it.
5. Do not start with "Click to" or "Press to". Name the result or the fact.

## Accessibility

- 1.4.13 Content on hover or focus: the tooltip is dismissible with Escape, hoverable because it stays shown while the pointer is on it, and persistent until the user dismisses it or moves away.
- On a touch screen the tooltip opens after a tap on its trigger, while the trigger also does its action, and closes with the next tap anywhere.
- 1.4.3 Contrast (minimum): the text meets 4.5:1 on `color.background.inverse` in both modes.
- 2.1.1 Keyboard: the tooltip shows on keyboard focus.
- 2.4.7 Focus visible: the tooltip does not cover or replace the trigger's focus ring.
- 3.2.1 On focus: showing the tooltip does not change focus or context.
- 4.1.2 Name, role, value: the trigger keeps its own role and name. The tooltip text is its `aria-description`. The bubble has `role="tooltip"` and is hidden from the accessibility tree because the trigger already carries the text.
- ARIA pattern: Tooltip (WAI-ARIA Authoring Practices).

## Related items

- `button`: with only an icon, it shows its label in a tooltip.
- `button`: a common trigger.
- `form-field`: its hint is for text that is needed to complete the task.
- `dropdown-menu`: a floating surface that opens on activation and holds actions.
