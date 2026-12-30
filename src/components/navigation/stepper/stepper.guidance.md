## When to use

- A form or process has 3 to 7 steps in a fixed order, such as "Request a service project" in 4 steps.
- The user needs to see how far along they are and what is left, on every step.
- A long request is easier in short steps: each step holds its fields, and the stepper shows one step at a time with Continue and Back.
- A task that is not a form runs in a fixed order, such as an import: upload, match, check, run. Each step holds its content.
- The steps are pages of their own and need the same step markers on every page: steps without content.

## When not to use

- The steps can be done in any order, or the user returns to them over days: use a `table` of the tasks with a status on each row.
- A process has 2 steps, or a single long step: show the text "Step 1 of 2" in an `eyebrow-label`.
- A form has 7 fields or fewer that fit on one screen: use one form, as the example "Form page" shows.
- A settings area where the user changes any group at any time: use `tabs` and save each group on its own.
- The user switches between views of the same content: use `tabs`.
- Only a share of work done matters, not the names of the steps: use `progress-bar`.
- The page is a record of what already happened, such as a request history: use `timeline`.

## Content rules

1. A label is a noun phrase of 1 to 3 words that names what the user does in the step: "Project details", "Budget", "Review".
2. Use sentence case and no final period.
3. The labels match the headings of the pages they name.
4. The status uses the fixed words: "Completed", "Current step", "Not started", "Has errors".
5. The number in a marker is the position of the step. Numbers start at 1.
6. Name the whole flow with `label`: "Request a service project".
7. The button says "Continue" on every step but the last. Name the last one for what it does with `finish-label`: "Submit request", "Start the import".
8. A step asks 1 question or a few related questions, at most 5 fields.
9. A form ends with a step that shows the answers, each with a way to change it, before the button that submits.

## Accessibility

- 1.3.1 Info and relationships: the stepper is an ordered list with an accessible name. The current step has `aria-current="step"`.
- 1.4.1 Use of color: each state has its own marker shape and its own status word.
- 1.4.3 Contrast (minimum): label and status text meet 4.5:1 in every state in both modes.
- 1.4.11 Non-text contrast: markers and connectors meet 3:1 against the surface.
- 2.4.3 Focus order: after Continue, Back, or a choice of a completed step, focus moves to the content of the new step, which is a group named "Step 2 of 4: Budget".
- 2.4.7 Focus visible: the focus ring on a link meets 3:1.
- 3.2.2 On input: changing a field never moves to another step.
- 3.3.1, 3.3.3: with a `form` in a step, each error shows at its field and in a list at the top. Continue stays on the step until that form finds nothing wrong.
- 2.5.8 Target size (minimum): a link is at least 24 px tall.
- 4.1.2 Name, role, value: the marker content is decorative. The label and status carry the name and the state.
- ARIA pattern: None.

## Related items

- `timeline`: a record of what happened, with a status on each event.
- `form`: checks the answers of a step.
- `key-value-list`: the answers on the last step of a form.
- `progress-bar`: a share of work done, with no step names.
- `table`: steps in any order, each with its status.
- `tabs`: peer views, not a sequence.
