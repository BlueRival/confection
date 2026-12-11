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

- [x] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [x] `open` (`boolean`, default `false`): what it changes; the attribute `open`, which the component writes back
- [ ] `persistent` (`boolean`, default `false`): what it changes; the attribute `persistent`, which the component writes back
- [x] `placement` (`string`, default `'end'`): what it changes; the attribute `placement`, which the component writes back
- [x] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back

### `bx-drawer`: events

- [ ] `bx-close` (detail `{ reason: string; }`): When the drawer has closed. `detail.reason` is `escape`, `close-button`, `backdrop`, or `method`.
- [ ] `bx-open` (detail `void`): When the drawer has opened and focus has moved inside.

### `bx-drawer`: methods

- [ ] `close(reason?: string) => Promise<void>`: Closes the drawer. `reason` is `escape`, `close-button`, `backdrop`, or `method`, and is sent with `bx-close`.
- [ ] `show() => Promise<void>`: Opens the drawer.

### `bx-drawer`: slots

- [x] the default slot: The drawer body.
- [x] slot `footer`: The drawer actions.

### `bx-drawer`: parts

- [x] part `body`: The scrolling body.
- [x] part `close-button`: The close icon button.
- [x] part `dialog`: The native dialog element.
- [x] part `footer`: The footer with the actions.
- [x] part `header`: The header with the heading and the close button.
- [x] part `heading`: The heading.
- [x] part `surface`: The visible panel.

### `bx-drawer`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-drawer--lg`
- [x] modifier `.bx-drawer--md`
- [x] modifier `.bx-drawer--sm`
- [x] modifier `.bx-drawer--start`
- [x] the classes of its parts: `__body`, `__close`, `__close-icon`, `__footer`, `__frame`, `__header`, `__heading`, `__surface`
