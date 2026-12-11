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

- [x] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [x] `error` (`string`, default `''`): what it changes; the attribute `error`, which the component writes back
- [ ] `headingLevel` (`number`, default `1`): what it changes; the attribute `heading-level`, which the component writes back
- [x] `hint` (`string`, default `''`): what it changes; the attribute `hint`
- [x] `legend` (`string`, default `''`): what it changes; the attribute `legend`
- [ ] `size` (`string`, default `'normal'`): what it changes; the attribute `size`, which the component writes back

### `bx-fieldset`: slots

- [x] the default slot: The fields.
- [x] slot `row`: Fields that are one answer, such as a start time and an end time. They sit in a row from the default range.

### `bx-fieldset`: parts

- [x] part `base`: The group.
- [x] part `body`: The region after the legend.
- [x] part `error`: The error message.
- [x] part `heading`: The heading element inside the legend, with `size="page-heading"`.
- [x] part `hint`: The help the user needs before answering.
- [x] part `legend`: The question or the name of the group.
- [x] part `row`: The row of the fields of one answer.

### `bx-fieldset`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-fieldset--error`
- [x] modifier `.bx-fieldset__legend--page-heading`
- [x] the classes of its parts: `__body`, `__heading`, `__hint`, `__legend`, `__legend--page-heading`, `__row`
