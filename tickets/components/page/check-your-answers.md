# check-your-answers

- Kind: component of the group page
- Element: `src/components/page/check-your-answers`
- Spec file: `src/components/page/check-your-answers/check-your-answers.spec.ts`
- Run: `npm run test:elements -- src/components/page/check-your-answers/check-your-answers.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-check-your-answers`, `bx-check-your-answers-row`, `bx-check-your-answers-section`
- [x] Renders `bx-check-your-answers` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-check-your-answers`: settings

- [ ] `backLabel` (`string`, default `''`): what it changes; the attribute `back-label`
- [ ] `busy` (`boolean`, default `false`): what it changes; the attribute `busy`, which the component writes back
- [ ] `declarationError` (`string`, default `'Select the box to confirm your request'`): what it changes; the attribute `declaration-error`
- [ ] `declarationLabel` (`string`, default `''`): what it changes; the attribute `declaration-label`
- [ ] `declared` (`boolean`, default `false`): what it changes; the attribute `declared`, which the component writes back
- [ ] `eyebrow` (`string`, default `''`): what it changes; the attribute `eyebrow`
- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `headingLevel` (`number`, default `1`): what it changes; the attribute `heading-level`, which the component writes back
- [ ] `progress` (`number`, default `0`): what it changes; the attribute `progress`
- [ ] `progressLabel` (`string`, default `'Progress'`): what it changes; the attribute `progress-label`
- [ ] `showError` (`boolean`, default `false`): what it changes; the attribute `show-error`, which the component writes back
- [ ] `submitLabel` (`string`, default `'Submit request'`): what it changes; the attribute `submit-label`

### `bx-check-your-answers`: events

- [ ] `bx-back` (detail `void`): The reader chose Back.
- [ ] `bx-submit` (detail `void`): The reader chose Submit with the declaration selected, and the tag is not `busy`.

### `bx-check-your-answers`: methods

- [ ] `focusHeading() => Promise<void>`: Moves focus to the heading, for a page that shows this one after another page.

### `bx-check-your-answers`: slots

- [ ] the default slot: The sections, as `bx-check-your-answers-section` tags.
- [ ] slot `status`: A message about the last action, such as a note on the answer the reader chose to change.

### `bx-check-your-answers`: parts

- [ ] part `content`: The region of the sections and the declaration.
- [ ] part `declaration`: The box that holds the declaration checkbox.
- [ ] part `page`: The form page that holds the heading, the sections, and the actions.

### `bx-check-your-answers`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### `bx-check-your-answers-row`: settings

- [ ] `addLabel` (`string`, default `''`): what it changes; the attribute `add-label`
- [ ] `changeHref` (`string`, default `''`): what it changes; the attribute `change-href`
- [ ] `changeLabel` (`string`, default `''`): what it changes; the attribute `change-label`
- [ ] `emptyText` (`string`, default `''`): what it changes; the attribute `empty-text`
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `name` (`string`, default `''`): what it changes; the attribute `name`
- [ ] `value` (`string`, default `''`): what it changes; the attribute `value`

### `bx-check-your-answers-row`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### `bx-check-your-answers-section`: settings

- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `headingLevel` (`number`, default `2`): what it changes; the attribute `heading-level`, which the component writes back

### `bx-check-your-answers-section`: events

- [ ] `bx-change` (detail `{ name: string; href: string; }`): The reader chose a Change or Add link. The detail holds `name` and `href` of the row.

### `bx-check-your-answers-section`: slots

- [ ] the default slot: The rows, as `bx-check-your-answers-row` tags.

### `bx-check-your-answers-section`: parts

- [ ] part `action`: The cell of the Change or Add link.
- [ ] part `base`: The section.
- [ ] part `link`: The Change or Add link.
- [ ] part `list`: The list of answers, a `dl` element.
- [ ] part `row`: One question with its answer and its link.
- [ ] part `title`: The heading of the section.

### `bx-check-your-answers-section`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] the classes of its parts: `__action`, `__declaration`, `__empty`, `__link`, `__list`, `__row`, `__section`
