# confirmation-dialog

- Kind: component of the group overlays
- Element: `src/components/overlays/confirmation-dialog`
- Spec file: `src/components/overlays/confirmation-dialog/confirmation-dialog.spec.ts`
- Run: `npm run test:elements -- src/components/overlays/confirmation-dialog/confirmation-dialog.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-confirmation-dialog`
- [x] Renders `bx-confirmation-dialog` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-confirmation-dialog`: settings

- [x] `cancelLabel` (`string`, default `'Cancel'`): what it changes; the attribute `cancel-label`
- [x] `confirmLabel` (`string`, default `'Confirm'`): what it changes; the attribute `confirm-label`
- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [x] `message` (`string`, default `''`): what it changes; the attribute `message`
- [x] `open` (`boolean`, default `false`): what it changes; the attribute `open`, which the component writes back
- [x] `requireText` (`string`, default `''`): what it changes; the attribute `require-text`
- [ ] `variant` (`string`, default `'default'`): what it changes; the attribute `variant`, which the component writes back

### `bx-confirmation-dialog`: events

- [ ] `bx-cancel` (detail `void`): When the user cancels with the cancel button, Escape, the close button, or the backdrop.
- [ ] `bx-confirm` (detail `void`): When the user presses the confirm button.

### `bx-confirmation-dialog`: methods

- [ ] `close() => Promise<void>`: Closes the dialog. It counts as a cancel.
- [ ] `show() => Promise<void>`: Opens the dialog.

### `bx-confirmation-dialog`: parts

- [ ] part `cancel-button`: The cancel button.
- [ ] part `confirm-button`: The confirm button.
- [ ] part `confirm-text`: The field for the required text.
- [x] part `dialog`: The modal dialog.
- [ ] part `message`: The message text.

### `bx-confirmation-dialog`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] the classes of its parts: `__confirm-text`, `__content`, `__icon`, `__message`, `__summary`
