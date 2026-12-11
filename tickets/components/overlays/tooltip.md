# tooltip

- Kind: component of the group overlays
- Element: `src/components/overlays/tooltip`
- Spec file: `src/components/overlays/tooltip/tooltip.spec.ts`
- Run: `npm run test:elements -- src/components/overlays/tooltip/tooltip.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-tooltip`
- [x] Renders `bx-tooltip` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-tooltip`: settings

- [x] `decorative` (`boolean`, default `false`): what it changes; the attribute `decorative`, which the component writes back
- [ ] `delay` (`number`, default `500`): what it changes; the attribute `delay`
- [ ] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [x] `open` (`boolean`, default `false`): what it changes; the attribute `open`, which the component writes back
- [ ] `placement` (`string`, default `'bottom'`): what it changes; the attribute `placement`, which the component writes back
- [x] `text` (`string`, default `''`): what it changes; the attribute `text`

### `bx-tooltip`: methods

- [ ] `hide() => Promise<void>`: Closes the bubble.
- [ ] `show() => Promise<void>`: Opens the bubble now, without the delay.

### `bx-tooltip`: slots

- [x] the default slot: The trigger: a button, a link, or any focusable element.

### `bx-tooltip`: parts

- [x] part `bubble`: The bubble with the text.
- [x] part `container`: The wrapper around the trigger. The bubble is positioned against it.

### `bx-tooltip`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-tooltip--above`
- [ ] modifier `.bx-tooltip--align-end`
- [ ] modifier `.bx-tooltip--align-start`
- [x] modifier `.bx-tooltip--open`
- [x] the classes of its parts: `__bubble`
