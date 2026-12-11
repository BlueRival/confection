# button

- Kind: component of the group actions
- Element: `src/components/actions/button`
- Spec file: `src/components/actions/button/button.spec.ts`
- Run: `npm run test:elements -- src/components/actions/button/button.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-button`
- [x] Renders `bx-button` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-button`: settings

- [x] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [x] `fullWidth` (`boolean`, default `false`): what it changes; the attribute `full-width`, which the component writes back
- [x] `href` (`string | undefined`): what it changes; the attribute `href`
- [x] `iconEnd` (`IconName`): what it changes; the attribute `icon-end`
- [x] `iconStart` (`IconName`): what it changes; the attribute `icon-start`
- [x] `label` (`string | undefined`): what it changes; the attribute `label`
- [x] `loading` (`boolean`, default `false`): what it changes; the attribute `loading`, which the component writes back
- [ ] `name` (`string | undefined`): what it changes; the attribute `name`
- [x] `size` (`"lg" | "md" | "sm"`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [ ] `target` (`string | undefined`): what it changes; the attribute `target`
- [ ] `type` (`"button" | "reset" | "submit"`, default `'button'`): what it changes; the attribute `type`, which the component writes back
- [ ] `value` (`string | undefined`): what it changes; the attribute `value`
- [x] `variant` (`"accent" | "primary" | "secondary" | "tertiary" | "warning"`, default `'primary'`): what it changes; the attribute `variant`, which the component writes back

### `bx-button`: slots

- [x] the default slot: The button label.

### `bx-button`: parts

- [x] part `button`: The native button or link.

### `bx-button`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-button--accent`
- [x] modifier `.bx-button--full-width`
- [ ] modifier `.bx-button--icon-only`
- [x] modifier `.bx-button--lg`
- [x] modifier `.bx-button--loading`
- [x] modifier `.bx-button--primary`
- [x] modifier `.bx-button--secondary`
- [x] modifier `.bx-button--sm`
- [x] modifier `.bx-button--tertiary`
- [x] modifier `.bx-button--warning`
- [x] the classes of its parts: `__icon`, `__spinner`
- [ ] the states it styles by attribute: `aria-disabled`
