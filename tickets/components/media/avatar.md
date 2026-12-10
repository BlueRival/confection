# avatar

- Kind: component of the group media
- Element: `src/components/media/avatar`
- Spec file: `src/components/media/avatar/avatar.spec.ts`
- Run: `npm run test:elements -- src/components/media/avatar/avatar.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-avatar`
- [x] Renders `bx-avatar` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-avatar`: settings

- [ ] `color` (`string`, default `''`): what it changes; the attribute `color`, which the component writes back
- [ ] `decorative` (`boolean`, default `false`): what it changes; the attribute `decorative`, which the component writes back
- [ ] `name` (`string`, default `''`): what it changes; the attribute `name`
- [ ] `neutral` (`boolean`, default `false`): what it changes; the attribute `neutral`, which the component writes back
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back

### `bx-avatar`: parts

- [ ] part `base`: The circle.
- [ ] part `icon`: The person icon of the `neutral` avatar.
- [ ] part `initials`: The initials.

### `bx-avatar`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-avatar--lg`
- [ ] modifier `.bx-avatar--neutral`
- [ ] modifier `.bx-avatar--sm`
- [ ] the classes of its parts: `__icon`, `__image`, `__initials`
- [ ] the states it styles by attribute: `data-color`
