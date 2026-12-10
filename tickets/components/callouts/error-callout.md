# error-callout

- Kind: component of the group callouts
- Element: `src/components/callouts/error-callout`
- Spec file: `src/components/callouts/error-callout/error-callout.spec.ts`
- Run: `npm run test:elements -- src/components/callouts/error-callout/error-callout.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-error-callout`
- [x] Renders `bx-error-callout` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-error-callout`: settings

- [ ] `errors` (`ErrorCalloutEntry[]`, default `[]`): what it changes
- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `live` (`boolean`, default `false`): what it changes; the attribute `live`, which the component writes back

### `bx-error-callout`: slots

- [ ] the default slot: The message.
- [ ] slot `actions`: 1 or 2 links or buttons for the next step.

### `bx-error-callout`: parts

- [ ] part `actions`: The actions row.
- [ ] part `base`: The callout surface.
- [ ] part `body`: The message region.
- [ ] part `icon`: The error icon.
- [ ] part `link`: The link of one error.
- [ ] part `list`: The list of errors.
- [ ] part `title`: The title text.

### `bx-error-callout`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] the classes of its parts: `__link`, `__list`
