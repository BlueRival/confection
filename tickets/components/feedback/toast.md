# toast

- Kind: component of the group feedback
- Element: `src/components/feedback/toast`
- Spec file: `src/components/feedback/toast/toast.spec.ts`
- Run: `npm run test:elements -- src/components/feedback/toast/toast.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-toast`, `bx-toast-region`
- [x] Renders `bx-toast` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-toast`: settings

- [ ] `actionLabel` (`string`, default `''`): what it changes; the attribute `action-label`
- [ ] `duration` (`number`, default `6000`): what it changes; the attribute `duration`
- [ ] `leaving` (`boolean`, default `false`): what it changes; the attribute `leaving`, which the component writes back
- [ ] `onAction` (`((event: MouseEvent) => void) | undefined`): what it changes
- [ ] `variant` (`string`, default `'info'`): what it changes; the attribute `variant`, which the component writes back

### `bx-toast`: events

- [ ] `bx-action` (detail `void`): When the user presses the action button.
- [ ] `bx-close` (detail `{ reason: string; }`): When the toast starts to leave. `detail.reason` is `timeout`, `close-button`, `action`, `limit`, or `method`.

### `bx-toast`: methods

- [ ] `dismiss(reason?: string) => Promise<void>`: Plays the exit motion, then removes the toast. `reason` is reported in `bx-close`.

### `bx-toast`: slots

- [ ] the default slot: The message text.

### `bx-toast`: parts

- [ ] part `action`: The action button.
- [ ] part `close`: The close button.
- [ ] part `container`: The toast surface.
- [ ] part `icon`: The variant icon.
- [ ] part `message`: The message text.

### `bx-toast`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### `bx-toast-region`: slots

- [ ] the default slot: The toasts, oldest first.

### `bx-toast-region`: parts

- [ ] part `list`: The column of toasts.
- [ ] part `region`: The fixed container.

### `bx-toast-region`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-toast--error`
- [ ] modifier `.bx-toast--leaving`
- [ ] modifier `.bx-toast--success`
- [ ] modifier `.bx-toast--warning`
- [ ] the classes of its parts: `__action`, `__body`, `__close`, `__close-icon`, `__icon`, `__list`, `__message`
