# task-list

- Kind: component of the group data-display
- Element: `src/components/data-display/task-list`
- Spec file: `src/components/data-display/task-list/task-list.spec.ts`
- Run: `npm run test:elements -- src/components/data-display/task-list/task-list.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-task-list`
- [x] Renders `bx-task-list` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-task-list`: settings

- [ ] `headingLevel` (`number`, default `2`): what it changes; the attribute `heading-level`, which the component writes back
- [ ] `sections` (`TaskSection[]`, default `[]`): what it changes
- [ ] `submitHeading` (`string`, default `''`): what it changes; the attribute `submit-heading`
- [ ] `submitLabel` (`string`, default `''`): what it changes; the attribute `submit-label`

### `bx-task-list`: events

- [ ] `bx-task-open` (detail `{ id: string; }`): The user selected a task link. detail: { id }. The page shows the task.
- [ ] `bx-task-submit` (detail `void`): The user selected the submit button, which is enabled when every task is complete.

### `bx-task-list`: methods

- [ ] `focusTask(id: string) => Promise<void>`: Moves focus to the link of a task, for a page that returns to the list from the task.

### `bx-task-list`: parts

- [ ] part `base`: The task list.
- [ ] part `heading`: The numbered heading of a section.
- [ ] part `hint`: The hint under the name of a task.
- [ ] part `items`: The list of tasks of a section.
- [ ] part `link`: The link of a task.
- [ ] part `name`: The name of a task.
- [ ] part `number`: The number of a section.
- [ ] part `progress`: The sentence with the counts. It is a polite live region.
- [ ] part `section`: A group of tasks.
- [ ] part `status`: The status of a task.
- [ ] part `submit`: The final section.
- [ ] part `submit-button`: The submit button.
- [ ] part `submit-heading`: The heading of the final section.
- [ ] part `submit-text`: The text that says when the button is available.
- [ ] part `task`: One task row.

### `bx-task-list`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-task-list__name--blocked`
- [ ] the classes of its parts: `__body`, `__heading`, `__hint`, `__items`, `__link`, `__name`, `__name--blocked`, `__number`, `__page`, `__progress`, `__section`, `__status`, `__submit`, `__submit-text`, `__task`, `__task-page`
