## When to use

- Ask the user to pick one option from a known list of 7 or more: an account, a region, a country.
- Use it when the list is short enough to scroll through and the options are plain text.

## When not to use

- Fewer than 7 options: use `radio-group`, so every option is visible.
- The user must type to find an option in a long list, or may choose several: use `combobox` or `multiselect`.
- The options need icons, descriptions, or other rich content: use `combobox` or a `dropdown-menu`.
- The choice runs an action instead of setting a value: use `dropdown-menu`.

## Content rules

1. The label names the answer in sentence case with no colon: "Account".
2. The placeholder starts with "Select" and names the answer: "Select an account". It is not a replacement for the label.
3. Option labels are sentence case, short, and different from each other in their first words, because users scan by first word.
4. Sort options in an order the user expects: alphabetical, or by size or time when that is how people think of them.
5. The error states the problem and the fix: "Select the account that owns the workload".
6. In a list of fonts, give each option its `font`, so its name shows what the font looks like. Everywhere else the options keep the font of the page.
7. Mark the fields that are optional with "(optional)". Do not mark required fields with an asterisk.

## Accessibility

- 1.3.1 Info and relationships: the label names the control through `aria-labelledby`. The hint and error are joined by `aria-describedby`. Groups are `role="group"` parts named by their heading.
- 3.3.1 Error identification and 3.3.3 Error suggestion: the error states the problem and the fix, starts with "Error:" for screen readers, and sets `aria-invalid="true"`.
- 3.3.2 Labels or instructions: every select has a visible label, except where the context names it.
- 1.4.11 Non-text contrast: the border and the chevron meet 3:1 against the surface in both modes.
- 2.4.7 Focus visible: the focus ring meets 3:1.
- 2.5.8 Target size: the whole control is the target, at least 40 px tall.
- 4.1.2 Name, role, value: the control has the role `combobox` with `aria-expanded`, `aria-controls` (the list), and `aria-activedescendant` (the active option) while the list is open. The list has the role `listbox`, and each option the role `option` with `aria-selected` (true for the chosen option) and `aria-disabled` when it cannot be chosen.
- ARIA pattern: Select-Only Combobox of the WAI-ARIA Authoring Practices.

## Related items

- `form-field`: the label, hint, and error structure.
- `inline-validation-message`: the error message.
- `form`: checks the answers and lists every problem at the top.
- `radio-group`: fewer than 7 options.
- `combobox`, `multiselect`, `dropdown-menu`: other ways to choose.
