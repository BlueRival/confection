# icon-button

- Kind: component of the group actions
- Element: `src/components/actions/icon-button`
- Spec file: `src/components/actions/icon-button/icon-button.spec.ts`
- Run: `npm run test:elements -- src/components/actions/icon-button/icon-button.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-icon-button`
- [x] Renders `bx-icon-button` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-icon-button`: settings

- [ ] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [ ] `href` (`string | undefined`): what it changes; the attribute `href`
- [ ] `icon` (`IconName`, default `'info'`): what it changes; the attribute `icon`
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `noTooltip` (`boolean`, default `false`): what it changes; the attribute `no-tooltip`, which the component writes back
- [ ] `pressed` (`boolean`, default `false`): what it changes; the attribute `pressed`, which the component writes back
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [ ] `target` (`string | undefined`): what it changes; the attribute `target`
- [ ] `toggle` (`boolean`, default `false`): what it changes; the attribute `toggle`, which the component writes back
- [ ] `tooltipPlacement` (`string`, default `'bottom'`): what it changes; the attribute `tooltip-placement`
- [ ] `variant` (`string`, default `'secondary'`): what it changes; the attribute `variant`, which the component writes back

### `bx-icon-button`: events

- [ ] `bx-toggle` (detail `{ pressed: boolean; }`): When the user changes a toggle button. `detail.pressed` is the new state.

### `bx-icon-button`: parts

- [ ] part `button`: The native button or link.
- [ ] part `icon`: The icon.

### `bx-icon-button`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-icon-button__icon--lg`
- [ ] the classes of its parts: `__icon--lg`
- [ ] the states it styles by attribute: `aria-disabled`, `aria-pressed`
