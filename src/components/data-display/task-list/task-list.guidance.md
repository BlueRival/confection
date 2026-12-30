## When to use

- The work has 5 or more tasks that the user can do in any order, over more than one visit, such as onboarding an account workload to service.
- Some tasks depend on others, and the user needs to see which tasks wait.
- Different people may complete different tasks before one person submits.

## When not to use

- The tasks must be done in a fixed order and each has 1 or 2 fields: use `multi-step-form`.
- The user fills 1 short form: use `form-page`.
- The user tracks a request that someone else is reviewing: use a `timeline` of its stages, as the example of an approval request does.
- There are fewer than 5 tasks: use a single page with `form-field` groups.

## Content rules

1. Section headings name the topic: "Account and workload", "Access", "Network and security", "Budget".
2. Task names start with a verb and name the object: "Add user groups", "Complete the data classification form".
3. Status words are exactly: Not started, In progress, Completed, Cannot start yet.
4. A Cannot start yet hint names the blocking task: "Add user groups first."
5. The progress sentence uses digits: "You have completed 2 of 8 tasks."
6. The submit text says how many tasks remain, in digits.
7. A task title on the task page matches the task name on the list exactly.
8. A task name is unique on the page, so a link has one meaning.

## Accessibility

- 1.3.1 Info and relationships: each section is a heading followed by a list. The status is text inside the list item. The headings are real headings. The `heading-level` attribute (1 to 6, default 2) sets their level.
- 2.4.4 Link purpose: the link text is the task name. The row also reads the status, because the status follows the link in the same list item.
- 1.4.1 Use of color: every status is a word. Cannot start yet has no link and a hint.
- 2.5.8 Target size: the link covers the whole row, 44 CSS pixels tall at least.
- 4.1.3 Status messages: the progress sentence is inside a polite status region.
- 2.4.3 Focus order: Tab visits the task links in section order, and focus returns to the opened task link.
- ARIA pattern: None.

## Related items

- `multi-step-form`: the layout for a fixed order.
- `timeline`: the stages of a request after the user submits.
- `status`: the status words.
- `breadcrumb`, `page-header-block`: page navigation.
- `button`: the submit action.
