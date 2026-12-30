## When to use

- Explain a task that has 3 to 8 steps that the reader does in order, such as requesting a project.
- Show the stages of a service, with a title and a short detail for each.

## When not to use

- The steps are short sentences with no title or detail: use `ordered-list`.
- The reader moves through the steps and does each one on the page: use `stepper`.
- The items have no order: use `unordered-list`.

## Content rules

1. Start each title with a verb: "Request a project", "Review the access mapping".
2. State who does the step when it is not the reader: "The team sets up the project".
3. Give a time when it is known: "within 2 business days".
4. Use 3 to 8 steps. Split a longer process into stages.
5. Do not number the titles in the text. The list numbers them.

## Accessibility

- 1.3.1 Info and relationships: the markup is an `ol`, and `role="list"` keeps the list semantics when the list style is removed. Each title is a real heading. The `heading-level` setting (1 to 6, default 3) gives it the level that fits the page outline. The visible number has an empty text alternative, so a screen reader announces the position once.
- 1.4.1 Use of color: the current step is also named by hidden text and `aria-current="step"`.
- 1.4.3 Contrast (minimum): the number, title, and detail meet 4.5:1 in both modes.
- 1.4.11 Non-text contrast: the circle border meets 3:1.
- ARIA pattern: none beyond `aria-current="step"`.

## Related items

- `ordered-list`: plain numbered text.
- `heading`: the text style of the title.
- `paragraph`: the text in `detail`.
