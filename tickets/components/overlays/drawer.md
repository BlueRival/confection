# drawer

- Kind: component of the group overlays
- Element: `src/components/overlays/drawer`
- Spec file: `src/components/overlays/drawer/drawer.spec.ts`
- Run: `npm run test:elements -- src/components/overlays/drawer/drawer.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-drawer`
- [x] Renders `bx-drawer` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-drawer`: settings

- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `open` (`boolean`, default `false`): what it changes; the attribute `open`, which the component writes back
- [ ] `persistent` (`boolean`, default `false`): what it changes; the attribute `persistent`, which the component writes back
- [ ] `placement` (`string`, default `'end'`): what it changes; the attribute `placement`, which the component writes back
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back

### `bx-drawer`: events

- [ ] `bx-close` (detail `{ reason: string; }`): When the drawer has closed. `detail.reason` is `escape`, `close-button`, `backdrop`, or `method`.
- [ ] `bx-open` (detail `void`): When the drawer has opened and focus has moved inside.

### `bx-drawer`: methods

- [ ] `close(reason?: string) => Promise<void>`: Closes the drawer. `reason` is `escape`, `close-button`, `backdrop`, or `method`, and is sent with `bx-close`.
- [ ] `show() => Promise<void>`: Opens the drawer.

### `bx-drawer`: slots

- [ ] the default slot: The drawer body.
- [ ] slot `footer`: The drawer actions.

### `bx-drawer`: parts

- [ ] part `body`: The scrolling body.
- [ ] part `close-button`: The close icon button.
- [ ] part `dialog`: The native dialog element.
- [ ] part `footer`: The footer with the actions.
- [ ] part `header`: The header with the heading and the close button.
- [ ] part `heading`: The heading.
- [ ] part `surface`: The visible panel.

### `bx-drawer`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-drawer--lg`
- [ ] modifier `.bx-drawer--md`
- [ ] modifier `.bx-drawer--sm`
- [ ] modifier `.bx-drawer--start`
- [ ] the classes of its parts: `__body`, `__close`, `__close-icon`, `__footer`, `__frame`, `__header`, `__heading`, `__surface`
