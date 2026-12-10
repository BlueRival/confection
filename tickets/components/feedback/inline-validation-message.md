# inline-validation-message

- Kind: component of the group feedback
- Element: `src/components/feedback/inline-validation-message`
- Spec file: `src/components/feedback/inline-validation-message/inline-validation-message.spec.ts`
- Run: `npm run test:elements -- src/components/feedback/inline-validation-message/inline-validation-message.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-inline-validation-message`
- [x] Renders `bx-inline-validation-message` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-inline-validation-message`: settings

- [ ] `variant` (`string`, default `'error'`): what it changes; the attribute `variant`, which the component writes back

### `bx-inline-validation-message`: slots

- [ ] the default slot: The message: the problem and the fix, in one sentence.

### `bx-inline-validation-message`: parts

- [ ] part `base`: The message line.
- [ ] part `icon`: The status icon.
- [ ] part `prefix`: The visually hidden word that names the type, "Error: " or "Success: ".
- [ ] part `text`: The message text, with its hidden prefix.

### `bx-inline-validation-message`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-inline-validation-message--success`
- [ ] the classes of its parts: `__icon`
