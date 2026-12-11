# disclosure

- Kind: component of the group data-display
- Element: `src/components/data-display/disclosure`
- Spec file: `src/components/data-display/disclosure/disclosure.spec.ts`
- Run: `npm run test:elements -- src/components/data-display/disclosure/disclosure.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-disclosure`
- [x] Renders `bx-disclosure` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-disclosure`: settings

- [x] `boxed` (`boolean`, default `false`): what it changes; the attribute `boxed`, which the component writes back
- [x] `name` (`string`, default `''`): what it changes; the attribute `name`
- [ ] `open` (`boolean`, default `false`): what it changes; the attribute `open`, which the component writes back
- [x] `summary` (`string`, default `''`): what it changes; the attribute `summary`

### `bx-disclosure`: slots

- [x] the default slot: The content that shows when the disclosure is open.

### `bx-disclosure`: parts

- [x] part `base`: The native details element.
- [x] part `content`: The block that shows when open.
- [x] part `icon`: The chevron.
- [x] part `summary`: The summary that opens and closes it.

### `bx-disclosure`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-disclosure--animated`
- [x] modifier `.bx-disclosure--boxed`
- [x] the classes of its parts: `__content`, `__icon`, `__summary`
