# popover

- Kind: component of the group overlays
- Element: `src/components/overlays/popover`
- Spec file: `src/components/overlays/popover/popover.spec.ts`
- Run: `npm run test:elements -- src/components/overlays/popover/popover.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-popover`
- [x] Renders `bx-popover` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-popover`: settings

- [x] `closable` (`boolean`, default `false`): what it changes; the attribute `closable`, which the component writes back
- [x] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [x] `open` (`boolean`, default `false`): what it changes; the attribute `open`, which the component writes back
- [x] `placement` (`string`, default `'start'`): what it changes; the attribute `placement`, which the component writes back
- [x] `triggerLabel` (`string`, default `'Open'`): what it changes; the attribute `trigger-label`

### `bx-popover`: events

- [ ] `bx-close` (detail `{ reason: string; }`): When the popover has closed. `detail.reason` is `escape`, `close-button`, `outside`, `focus-out`, `trigger`, or `method`.
- [ ] `bx-open` (detail `void`): When the popover has opened and focus has moved inside.

### `bx-popover`: methods

- [ ] `close(reason?: string) => Promise<void>`: Closes the popover. `reason` is sent with `bx-close`.
- [ ] `show() => Promise<void>`: Opens the popover.

### `bx-popover`: slots

- [x] the default slot: The popover content.
- [x] slot `footer`: Actions aligned to the inline end.
- [x] slot `trigger`: The button that opens the popover. When empty, a secondary button labelled `trigger-label` is used.

### `bx-popover`: parts

- [x] part `body`: The content area.
- [x] part `close-button`: The close icon button.
- [x] part `footer`: The footer with the actions.
- [x] part `header`: The header with the heading and the close button.
- [x] part `heading`: The heading.
- [x] part `panel`: The floating surface.
- [x] part `trigger`: The default trigger button.

### `bx-popover`: what it listens for

- [ ] `keydown`

### `bx-popover`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-popover--above`
- [x] modifier `.bx-popover--center`
- [x] modifier `.bx-popover--end`
- [x] modifier `.bx-popover--open`
- [x] the classes of its parts: `__body`, `__close`, `__close-icon`, `__footer`, `__header`, `__heading`, `__panel`
