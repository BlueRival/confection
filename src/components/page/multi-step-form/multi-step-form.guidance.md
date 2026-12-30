## When to use

- A request has more than 7 fields, such as a service project request or a plan upgrade.
- Later questions depend on earlier answers, so showing every field at once would confuse the user.
- Users need to stop and finish later, such as an application that needs a billing code from the finance team.

## When not to use

- A form with 7 fields or fewer that fit on one screen: use one `form-page`.
- A task with one decision, such as approving a request: use a `confirmation-dialog`.
- A settings area where the user changes any group at any time: use `tabs` and save each group on its own.
- A first-run tour of a product: not covered by the design system.

## Content rules

1. The step indicator uses digits: "Step 2 of 4".
2. The heading is a question or a short noun phrase for the group: "Which environment do you need?", "Budget and billing".
3. The labels of Continue and Save and come back later are the same on every step.
4. The final step before the review also says "Continue". It does not say "Submit".
5. The saved confirmation says where the request is saved and who can open it.
6. A step does not repeat the indicator in its heading.

## Accessibility

- 2.4.2 Page titled: each step updates the page title to the step heading and the service name.
- 2.4.3 Focus order: after Continue or Back, focus moves to the new `h1`, which has `tabindex="-1"`.
- 1.3.1 Info and relationships: the progress bar has the progressbar role, a label, and a text value ("25 percent complete"). The eyebrow carries the step number as text. The heading is a real heading at the level of `heading-level` (1 to 6, default 1).
- 3.3.1, 3.3.3: with a `form` in a step, each error shows at its field and in a list at the top. Continue stays on the step until that form finds nothing wrong.
- 2.5.8 Target size: Back and the action buttons are at least 44 px high.
- 3.2.2 On input: changing a field never moves to another step.
- ARIA pattern: None.

## Related items

- `key-value-list`: the answers on the page after the last step.
- `form-page`: the layout of each step.
- `form`: checks the answers of a step.
- `progress-bar`, `button`, `eyebrow-label`: the parts.
- `callout`: the result on the page after the user submits the review.
