# multi-step-form

- Kind: component of the group page
- Element: `src/components/page/multi-step-form`
- Spec file: `src/components/page/multi-step-form/multi-step-form.spec.ts`
- Run: `npm run test:elements -- src/components/page/multi-step-form/multi-step-form.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-multi-step-form`, `bx-form-step`
- [x] Renders `bx-multi-step-form` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-multi-step-form`: settings

- [ ] `backLabel` (`string`, default `'Back'`): what it changes; the attribute `back-label`
- [ ] `continueLabel` (`string`, default `'Continue'`): what it changes; the attribute `continue-label`
- [ ] `errors` (`StepError[]`, default `[]`): what it changes
- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `headingLevel` (`number`, default `1`): what it changes; the attribute `heading-level`, which the component writes back
- [ ] `progressLabel` (`string`, default `'Progress'`): what it changes; the attribute `progress-label`
- [ ] `resumeLabel` (`string`, default `'Continue'`): what it changes; the attribute `resume-label`
- [ ] `returning` (`boolean`, default `false`): what it changes; the attribute `returning`, which the component writes back
- [ ] `saveLabel` (`string`, default `''`): what it changes; the attribute `save-label`
- [ ] `savedHeading` (`string`, default `'Your request is saved'`): what it changes; the attribute `saved-heading`
- [ ] `step` (`number`, default `0`): what it changes; the attribute `step`, which the component writes back
- [ ] `stepLabel` (`string`, default `'Step'`): what it changes; the attribute `step-label`
- [ ] `view` (`string`, default `'step'`): what it changes; the attribute `view`, which the component writes back

### `bx-multi-step-form`: events

- [ ] `bx-continue` (detail `{ step: number; }`): The reader chose Continue. Cancelable: the page checks the answers of the step and cancels the event to stay. The detail holds `step`.
- [ ] `bx-save` (detail `{ step: number; }`): The reader chose the save button. Cancelable. The detail holds `step`.
- [ ] `bx-step-change` (detail `{ step: number; view: string; returning: boolean; }`): The tag moved to another step or page. The detail holds `step`, `view`, and `returning`.

### `bx-multi-step-form`: slots

- [ ] the default slot: The steps, as `bx-form-step` tags. Only the current one shows, and the others keep their answers.
- [ ] slot `done`: The page shown after the reader submits, such as a confirmation, when `view` is `done`.
- [ ] slot `review`: The review page, a `bx-check-your-answers`, shown when `view` is `review`.
- [ ] slot `saved`: The text of the saved page: where the request is saved and who can open it.

### `bx-multi-step-form`: parts

- [ ] part `page`: The form page that holds the current step.

### `bx-multi-step-form`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### `bx-form-step`: settings

- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`

### `bx-form-step`: slots

- [ ] the default slot: The fields of the step.

### `bx-form-step`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] the classes of its parts: `__back`
