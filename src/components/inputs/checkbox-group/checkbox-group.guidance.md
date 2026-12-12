## When to use

- Ask a question with several valid answers at once: which environments a project needs, which accounts can see a report, which alerts to send.
- Ask for confirmation of several separate statements, where each statement needs its own answer.

## When not to use

- Exactly one answer is valid: use `radio-group`, or `select` for 7 or more options.
- A single option turns on or off right away, such as a setting: use `switch`.
- One statement needs one yes or no, such as "I accept the terms": use `checkbox`.
- The list is longer than about 10 options or the user must search it: use `multiselect`.

## Content rules

1. The legend asks the question in sentence case with no colon: "Which environments do you need?"
2. Each label names one option in a few words. Do not start labels with a verb unless the option is an action.
3. Order options in the order users expect: lifecycle order, size order, or alphabetical. Do not order by popularity.
4. A hint under the legend says how many answers are valid: "Select all that apply."
5. The select all label is "Select all". Do not change it to "Everything" or "All of the above".
6. The error states the fix: "Select at least one environment".
7. Do not use the group to choose between options that exclude each other.

## Accessibility

- 1.3.1 Info and relationships: the options sit in a `fieldset` with a `legend`, so a screen reader announces the question with each option. The hint and error are joined by `aria-describedby`.
- 3.3.1 Error identification and 3.3.3 Error suggestion: the error states the fix, starts with "Error:" for screen readers, and shows an icon and a bar, so the state is not color alone.
- 3.3.2 Labels or instructions: every group has a visible legend, except where the context names it.
- 2.5.8 Target size: the row of each option is at least 24 px tall and the whole row is the click target.
- 1.4.11 Non-text contrast: the box border meets 3:1 against the surface in both modes.
- 2.4.7 Focus visible: the focus ring meets 3:1.
- ARIA pattern: native `fieldset`, `legend`, and `input type="checkbox"`. No ARIA role is added. The select all option uses the native mixed state of a checkbox.

## Related items

- `checkbox`: the single option that the group repeats.
- `fieldset`: the grouping element under the group.
- `form-field`: the hint and error structure.
- `radio-group`, `switch`, `multiselect`: other ways to choose.
