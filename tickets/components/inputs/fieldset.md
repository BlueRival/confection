# fieldset

- Kind: component of the group inputs
- Element: `src/components/inputs/fieldset`
- Spec file: `src/components/inputs/fieldset/fieldset.spec.ts`
- Run: `npm run test:elements -- src/components/inputs/fieldset/fieldset.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-fieldset`
- [x] Renders `bx-fieldset` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-fieldset`: settings

- [ ] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [ ] `error` (`string`, default `''`): what it changes; the attribute `error`, which the component writes back
- [ ] `headingLevel` (`number`, default `1`): what it changes; the attribute `heading-level`, which the component writes back
- [ ] `hint` (`string`, default `''`): what it changes; the attribute `hint`
- [ ] `legend` (`string`, default `''`): what it changes; the attribute `legend`
- [ ] `size` (`string`, default `'normal'`): what it changes; the attribute `size`, which the component writes back

### `bx-fieldset`: slots

- [ ] the default slot: The fields.
- [ ] slot `row`: Fields that are one answer, such as a start time and an end time. They sit in a row from the default range.

### `bx-fieldset`: parts

- [ ] part `base`: The group.
- [ ] part `body`: The region after the legend.
- [ ] part `error`: The error message.
- [ ] part `heading`: The heading element inside the legend, with `size="page-heading"`.
- [ ] part `hint`: The help the user needs before answering.
- [ ] part `legend`: The question or the name of the group.
- [ ] part `row`: The row of the fields of one answer.

### `bx-fieldset`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-fieldset--error`
- [ ] modifier `.bx-fieldset__legend--page-heading`
- [ ] the classes of its parts: `__body`, `__heading`, `__hint`, `__legend`, `__legend--page-heading`, `__row`
