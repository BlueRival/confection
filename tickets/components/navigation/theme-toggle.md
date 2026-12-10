# theme-toggle

- Kind: component of the group navigation
- Element: `src/components/navigation/theme-toggle`
- Spec file: `src/components/navigation/theme-toggle/theme-toggle.spec.ts`
- Run: `npm run test:elements -- src/components/navigation/theme-toggle/theme-toggle.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-theme-toggle`
- [x] Renders `bx-theme-toggle` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-theme-toggle`: settings

- [ ] `compact` (`boolean`, default `false`): what it changes; the attribute `compact`, which the component writes back
- [ ] `label` (`string`, default `'Theme'`): what it changes; the attribute `label`
- [ ] `storageKey` (`string`, default `'bx-theme'`): what it changes; the attribute `storage-key`
- [ ] `value` (`string`, default `''`): what it changes; the attribute `value`, which the component writes back

### `bx-theme-toggle`: events

- [ ] `bx-theme-change` (detail `{ value: string; resolved: string; }`): The theme changed. `detail.value` is `light`, `dark`, or `system`. `detail.resolved` is `light` or `dark`, the theme in effect.

### `bx-theme-toggle`: parts

- [ ] part `group`: The fieldset around the options.
- [ ] part `input`: The native radio input.
- [ ] part `legend`: The legend, "Theme" by default.
- [ ] part `option`: One radio option with its label.

### `bx-theme-toggle`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-theme-toggle--compact`
- [ ] modifier `.bx-theme-toggle__option--selected`
- [ ] the classes of its parts: `__check`, `__face`, `__input`, `__legend`, `__option`, `__option--selected`, `__options`
