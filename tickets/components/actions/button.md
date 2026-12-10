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

- [ ] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [ ] `fullWidth` (`boolean`, default `false`): what it changes; the attribute `full-width`, which the component writes back
- [ ] `href` (`string | undefined`): what it changes; the attribute `href`
- [ ] `iconEnd` (`IconName`): what it changes; the attribute `icon-end`
- [ ] `iconStart` (`IconName`): what it changes; the attribute `icon-start`
- [ ] `label` (`string | undefined`): what it changes; the attribute `label`
- [ ] `loading` (`boolean`, default `false`): what it changes; the attribute `loading`, which the component writes back
- [ ] `name` (`string | undefined`): what it changes; the attribute `name`
- [ ] `size` (`"lg" | "md" | "sm"`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [ ] `target` (`string | undefined`): what it changes; the attribute `target`
- [ ] `type` (`"button" | "reset" | "submit"`, default `'button'`): what it changes; the attribute `type`, which the component writes back
- [ ] `value` (`string | undefined`): what it changes; the attribute `value`
- [ ] `variant` (`"accent" | "primary" | "secondary" | "tertiary" | "warning"`, default `'primary'`): what it changes; the attribute `variant`, which the component writes back

### `bx-button`: slots

- [ ] the default slot: The button label.

### `bx-button`: parts

- [ ] part `button`: The native button or link.

### `bx-button`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-button--accent`
- [ ] modifier `.bx-button--full-width`
- [ ] modifier `.bx-button--icon-only`
- [ ] modifier `.bx-button--lg`
- [ ] modifier `.bx-button--loading`
- [ ] modifier `.bx-button--primary`
- [ ] modifier `.bx-button--secondary`
- [ ] modifier `.bx-button--sm`
- [ ] modifier `.bx-button--tertiary`
- [ ] modifier `.bx-button--warning`
- [ ] the classes of its parts: `__icon`, `__spinner`
- [ ] the states it styles by attribute: `aria-disabled`
