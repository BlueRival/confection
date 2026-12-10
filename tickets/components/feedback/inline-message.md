# inline-message

- Kind: component of the group feedback
- Element: `src/components/feedback/inline-message`
- Spec file: `src/components/feedback/inline-message/inline-message.spec.ts`
- Run: `npm run test:elements -- src/components/feedback/inline-message/inline-message.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-inline-message`
- [x] Renders `bx-inline-message` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-inline-message`: settings

- [ ] `action` (`string`, default `''`): what it changes; the attribute `action`
- [ ] `actionHref` (`string`, default `'#'`): what it changes; the attribute `action-href`
- [ ] `live` (`string`, default `''`): what it changes; the attribute `live`, which the component writes back
- [ ] `variant` (`string`, default `'info'`): what it changes; the attribute `variant`, which the component writes back

### `bx-inline-message`: slots

- [ ] the default slot: The sentence.

### `bx-inline-message`: parts

- [ ] part `action`: The action link.
- [ ] part `base`: The message surface.
- [ ] part `icon`: The variant icon.
- [ ] part `prefix`: The visually hidden word that names the variant.
- [ ] part `text`: The sentence, with its hidden prefix.

### `bx-inline-message`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-inline-message--error`
- [ ] modifier `.bx-inline-message--success`
- [ ] modifier `.bx-inline-message--warning`
- [ ] the classes of its parts: `__action`, `__icon`, `__text`
