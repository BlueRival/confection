# modal-dialog

- Kind: component of the group overlays
- Element: `src/components/overlays/modal-dialog`
- Spec file: `src/components/overlays/modal-dialog/modal-dialog.spec.ts`
- Run: `npm run test:elements -- src/components/overlays/modal-dialog/modal-dialog.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-modal-dialog`
- [x] Renders `bx-modal-dialog` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-modal-dialog`: settings

- [x] `alert` (`boolean`, default `false`): what it changes; the attribute `alert`, which the component writes back
- [x] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [x] `open` (`boolean`, default `false`): what it changes; the attribute `open`, which the component writes back
- [ ] `persistent` (`boolean`, default `false`): what it changes; the attribute `persistent`, which the component writes back
- [x] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back

### `bx-modal-dialog`: events

- [ ] `bx-close` (detail `{ reason: string; }`): When the dialog has closed. `detail.reason` is `escape`, `close-button`, `backdrop`, or `method`.
- [ ] `bx-open` (detail `void`): When the dialog has opened and focus has moved inside.

### `bx-modal-dialog`: methods

- [ ] `close(reason?: string) => Promise<void>`: Closes the dialog. `reason` is `escape`, `close-button`, `backdrop`, or `method`, and is sent with `bx-close`.
- [ ] `show() => Promise<void>`: Opens the dialog.

### `bx-modal-dialog`: slots

- [x] the default slot: The dialog body.
- [x] slot `footer`: The dialog actions.

### `bx-modal-dialog`: parts

- [x] part `body`: The scrolling body.
- [x] part `close-button`: The close icon button.
- [x] part `dialog`: The native dialog element.
- [x] part `footer`: The footer with the actions.
- [x] part `header`: The header with the heading and the close button.
- [x] part `heading`: The heading.
- [x] part `surface`: The visible window.

### `bx-modal-dialog`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-modal-dialog--lg`
- [x] modifier `.bx-modal-dialog--md`
- [x] modifier `.bx-modal-dialog--sm`
- [x] the classes of its parts: `__body`, `__close`, `__close-icon`, `__footer`, `__frame`, `__header`, `__heading`, `__surface`
