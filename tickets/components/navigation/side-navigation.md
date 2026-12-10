# side-navigation

- Kind: component of the group navigation
- Element: `src/components/navigation/side-navigation`
- Spec file: `src/components/navigation/side-navigation/side-navigation.spec.ts`
- Run: `npm run test:elements -- src/components/navigation/side-navigation/side-navigation.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-side-navigation`
- [x] Renders `bx-side-navigation` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-side-navigation`: settings

- [ ] `collapsed` (`boolean`, default `false`): what it changes; the attribute `collapsed`, which the component writes back
- [ ] `items` (`SideNavigationItem[]`, default `[]`): what it changes
- [ ] `label` (`string`, default `'Section'`): what it changes; the attribute `label`
- [ ] `open` (`boolean`, default `false`): what it changes; the attribute `open`, which the component writes back
- [ ] `toggleLabel` (`string`, default `'In this section'`): what it changes; the attribute `toggle-label`

### `bx-side-navigation`: events

- [ ] `bx-toggle` (detail `{ open: boolean; label?: string | undefined; }`): When a group or the narrow list opens or closes. The detail holds `open` and, for a group, `label`.

### `bx-side-navigation`: parts

- [ ] part `expander`: The chevron button of a group.
- [ ] part `link`: One link.
- [ ] part `list`: The top-level list.
- [ ] part `navigation`: The native nav element.
- [ ] part `toggle`: The button that opens the list in the narrow range.

### `bx-side-navigation`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-side-navigation--adaptive`
- [ ] modifier `.bx-side-navigation--collapsed`
- [ ] modifier `.bx-side-navigation--open`
- [ ] modifier `.bx-side-navigation__link--child`
- [ ] modifier `.bx-side-navigation__link--has-current`
- [ ] modifier `.bx-side-navigation__link--parent`
- [ ] the classes of its parts: `__expander`, `__icon`, `__label`, `__link`, `__link--child`, `__link--has-current`, `__link--parent`, `__list`, `__row`, `__sublist`, `__toggle`
- [ ] the states it styles by attribute: `aria-current`
