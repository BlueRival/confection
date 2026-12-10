# stepper

- Kind: component of the group navigation
- Element: `src/components/navigation/stepper`
- Spec file: `src/components/navigation/stepper/stepper.spec.ts`
- Run: `npm run test:elements -- src/components/navigation/stepper/stepper.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-stepper`, `bx-stepper-step`
- [x] Renders `bx-stepper` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-stepper`: settings

- [ ] `current` (`number`, default `1`): what it changes; the attribute `current`
- [ ] `errorStep` (`number`, default `0`): what it changes; the attribute `error-step`
- [ ] `label` (`string`, default `'Progress'`): what it changes; the attribute `label`
- [ ] `noLinks` (`boolean`, default `false`): what it changes; the attribute `no-links`, which the component writes back
- [ ] `steps` (`StepperStep[]`, default `[]`): what it changes
- [ ] `vertical` (`boolean`, default `false`): what it changes; the attribute `vertical`, which the component writes back

### `bx-stepper`: slots

- [ ] the default slot: The steps, as `bx-stepper-step` tags, in order.

### `bx-stepper`: parts

- [ ] part `base`: The ordered list, and the container that the narrow range responds to.
- [ ] part `label`: The name of the step.
- [ ] part `link`: The link inside the label of a completed step or a step with errors.
- [ ] part `marker`: The circle that shows the state of the step.
- [ ] part `status`: The word for the state of the step.
- [ ] part `step`: One step.

### `bx-stepper`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### `bx-stepper-step`: settings

- [ ] `href` (`string`, default `''`): what it changes; the attribute `href`, which the component writes back

### `bx-stepper-step`: slots

- [ ] the default slot: The name of the step.

### `bx-stepper-step`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-stepper--vertical`
- [ ] modifier `.bx-stepper__step--current`
- [ ] modifier `.bx-stepper__step--done`
- [ ] modifier `.bx-stepper__step--error`
- [ ] modifier `.bx-stepper__step--upcoming`
- [ ] the classes of its parts: `__label`, `__link`, `__marker`, `__marker-icon`, `__status`, `__step`, `__step--current`, `__step--done`, `__step--error`, `__step--upcoming`
