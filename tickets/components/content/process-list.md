# process-list

- Kind: component of the group content
- Element: `src/components/content/process-list`
- Spec file: `src/components/content/process-list/process-list.spec.ts`
- Run: `npm run test:elements -- src/components/content/process-list/process-list.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-process-list`, `bx-process-list-step`
- [x] Renders `bx-process-list` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-process-list`: settings

- [ ] `compact` (`boolean`, default `false`): what it changes; the attribute `compact`, which the component writes back
- [ ] `current` (`number`, default `0`): what it changes; the attribute `current`, which the component writes back
- [ ] `headingLevel` (`number`, default `3`): what it changes; the attribute `heading-level`, which the component writes back
- [ ] `steps` (`ProcessListStep[]`, default `[]`): what it changes

### `bx-process-list`: slots

- [ ] the default slot: The steps: `bx-process-list-step` elements.

### `bx-process-list`: parts

- [ ] part `base`: The list, an `ol` element.
- [ ] part `detail`: The detail of a step.
- [ ] part `step`: One step, an `li` element. It holds the step number.
- [ ] part `title`: The title of a step, a heading element at `heading-level`.

### `bx-process-list`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### `bx-process-list-step`: settings

- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`

### `bx-process-list-step`: slots

- [ ] the default slot: The detail of the step: what to do and what to expect.

### `bx-process-list-step`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-process-list--compact`
- [ ] the classes of its parts: `__content`, `__detail`, `__step`, `__title`
- [ ] the states it styles by attribute: `aria-current`
