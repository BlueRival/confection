# onboarding-tour

- Kind: component of the group overlays
- Element: `src/components/overlays/onboarding-tour`
- Spec file: `src/components/overlays/onboarding-tour/onboarding-tour.spec.ts`
- Run: `npm run test:elements -- src/components/overlays/onboarding-tour/onboarding-tour.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-onboarding-tour`
- [x] Renders `bx-onboarding-tour` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-onboarding-tour`: settings

- [ ] `index` (`number`, default `0`): what it changes; the attribute `index`
- [ ] `open` (`boolean`, default `false`): what it changes; the attribute `open`, which the component writes back
- [ ] `steps` (`TourStep[]`, default `[]`): what it changes

### `bx-onboarding-tour`: events

- [ ] `bx-complete` (detail `{ count: number; }`): When the user chooses Done on the last step.
- [ ] `bx-skip` (detail `{ reason: string; index: number; }`): When the user ends the tour early. `detail.reason` is `button` or `escape`, and `detail.index` is the step shown.
- [ ] `bx-step-change` (detail `{ index: number; previousIndex: number; count: number; step: TourStep | undefined; }`): When a step is shown. `detail` has `index`, `previousIndex` (-1 for the first step), `count`, and `step`.

### `bx-onboarding-tour`: methods

- [ ] `back() => Promise<void>`: Shows the previous step.
- [ ] `end() => Promise<void>`: Ends the tour without sending an event.
- [ ] `finish() => Promise<void>`: Ends the tour as completed and sends `bx-complete`.
- [ ] `goTo(index: number) => Promise<void>`: Shows the step at a position, counted from 0.
- [ ] `next() => Promise<void>`: Shows the next step, or finishes the tour on the last step.
- [ ] `skip(reason?: string) => Promise<void>`: Ends the tour early and sends `bx-skip`. `reason` is `button` or `escape`.
- [ ] `start(index?: number) => Promise<void>`: Starts the tour at a step. The previously focused element gets focus back when the tour ends.

### `bx-onboarding-tour`: parts

- [ ] part `actions`: The row of buttons.
- [ ] part `back`: The Back button.
- [ ] part `body`: The step text.
- [ ] part `count`: The text "Step 2 of 5".
- [ ] part `heading`: The step heading.
- [ ] part `next`: The Next or Done button.
- [ ] part `panel`: The floating step panel.
- [ ] part `ring`: The outline drawn around the target.
- [ ] part `skip`: The Skip tour button.

### `bx-onboarding-tour`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-onboarding-tour__panel--centered`
- [ ] the classes of its parts: `__actions`, `__body`, `__count`, `__heading`, `__panel`, `__panel--centered`, `__ring`, `__skip`
