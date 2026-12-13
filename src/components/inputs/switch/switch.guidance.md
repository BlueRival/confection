## When to use

- A setting has two states and changes the moment the user flips it, with no Save button: alerts on or off, a feature on or off.
- The page saves each change and says so.

## When not to use

- The choice is saved only when the user submits a form: use `checkbox`.
- The user agrees to a statement: use `checkbox`.
- The user picks one of more than two options: use `radio-group`.
- The choice runs an action, such as Delete: use `button`.

## Content rules

1. The label names the setting in sentence case, with no verb at the front: "Email budget alerts", not "Turn on alerts".
2. The label reads the same whether the switch is on or off. Do not change it when the state changes.
3. The hint says what happens when the setting is on.
4. Use "On" and "Off" for the state text. Do not use "Enabled", "Yes", or "Active".
5. Confirm the change in words near the switch: "Saved."

## Accessibility

- 4.1.2 Name, role, value: the native checkbox has `role="switch"`. Its checked state is exposed as the switch state. `aria-checked` is not added, because a native checkbox already carries it, and a second value could disagree.
- 1.3.1 Info and relationships: the label is a `label` for the input. The hint and error are joined by `aria-describedby`.
- 1.4.1 Use of color: the thumb position and the check inside it show the state in addition to color.
- 1.4.11 Non-text contrast: the track border meets 3:1 against the surface in both modes. In the on state the track meets 3:1 against the surface.
- 2.4.7 Focus visible: the focus ring meets 3:1.
- 2.5.8 Target size (minimum): the whole row is the target, at least 24 by 24 px.
- 4.1.3 Status messages: the page confirms the change in a polite live region.
- ARIA pattern: Switch of WAI-ARIA Authoring Practices, on a native checkbox.

## Related items

- `checkbox`: a choice saved on submit.
- `radio-group`: one of several options.
- `form-field`, `inline-validation-message`: the hint and error structure.
