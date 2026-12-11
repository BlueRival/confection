# error-state

- Kind: component of the group feedback
- Element: `src/components/feedback/error-state`
- Spec file: `src/components/feedback/error-state/error-state.spec.ts`
- Run: `npm run test:elements -- src/components/feedback/error-state/error-state.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-error-state`
- [x] Renders `bx-error-state` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-error-state`: settings

- [x] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [x] `headingLevel` (`null | number`, default `null`): what it changes; the attribute `heading-level`
- [x] `reference` (`string`, default `''`): what it changes; the attribute `reference`
- [x] `retrying` (`boolean`, default `false`): what it changes; the attribute `retrying`, which the component writes back
- [ ] `statusHref` (`string`, default `'#status'`): what it changes; the attribute `status-href`
- [x] `time` (`string`, default `''`): what it changes; the attribute `time`
- [ ] `variant` (`string`, default `'region'`): what it changes; the attribute `variant`, which the component writes back

### `bx-error-state`: events

- [ ] `retry` (detail `void`): The user selected Try again. The page repeats the request and sets `retrying` while it runs.

### `bx-error-state`: slots

- [x] the default slot: The text: whether the data is safe and what the user can do.

### `bx-error-state`: parts

- [x] part `actions`: The actions row.
- [x] part `art`: The circle that holds the error icon.
- [x] part `base`: The error state.
- [x] part `code`: The reference code.
- [x] part `reference`: The line that holds the reference code and the time.
- [x] part `retry`: The Try again button.
- [x] part `status`: The Check service status link.
- [x] part `text`: The text region.
- [x] part `title`: The heading element.

### `bx-error-state`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-error-state--page`
- [x] the classes of its parts: `__art`, `__code`, `__reference`
