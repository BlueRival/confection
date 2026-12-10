# alert-banner

- Kind: component of the group feedback
- Element: `src/components/feedback/alert-banner`
- Spec file: `src/components/feedback/alert-banner/alert-banner.spec.ts`
- Run: `npm run test:elements -- src/components/feedback/alert-banner/alert-banner.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-alert-banner`
- [x] Renders `bx-alert-banner` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-alert-banner`: settings

- [ ] `dismissible` (`boolean`, default `false`): what it changes; the attribute `dismissible`, which the component writes back
- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `live` (`boolean`, default `false`): what it changes; the attribute `live`, which the component writes back
- [ ] `variant` (`string`, default `'info'`): what it changes; the attribute `variant`, which the component writes back

### `bx-alert-banner`: events

- [ ] `bx-close` (detail `{ reason: "close-button"; }`): When the user dismisses the banner. Cancelable.

### `bx-alert-banner`: slots

- [ ] the default slot: The message body.
- [ ] slot `actions`: Links or buttons for the next step.

### `bx-alert-banner`: parts

- [ ] part `actions`: The actions row.
- [ ] part `body`: The message body.
- [ ] part `container`: The banner surface.
- [ ] part `dismiss`: The dismiss button.
- [ ] part `heading`: The title text.
- [ ] part `icon`: The variant icon.

### `bx-alert-banner`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-alert-banner--emergency`
- [ ] modifier `.bx-alert-banner--error`
- [ ] modifier `.bx-alert-banner--success`
- [ ] modifier `.bx-alert-banner--warning`
- [ ] the classes of its parts: `__actions`, `__body`, `__content`, `__dismiss`, `__dismiss-icon`, `__icon`, `__message`, `__title`
