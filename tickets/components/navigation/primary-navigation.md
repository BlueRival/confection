# primary-navigation

- Kind: component of the group navigation
- Element: `src/components/navigation/primary-navigation`
- Spec file: `src/components/navigation/primary-navigation/primary-navigation.spec.ts`
- Run: `npm run test:elements -- src/components/navigation/primary-navigation/primary-navigation.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-primary-navigation`
- [x] Renders `bx-primary-navigation` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-primary-navigation`: settings

- [ ] `items` (`PrimaryNavigationItem[]`, default `[]`): what it changes
- [x] `label` (`string`, default `'Primary'`): what it changes; the attribute `label`
- [ ] `variant` (`string`, default `'default'`): what it changes; the attribute `variant`, which the component writes back

### `bx-primary-navigation`: parts

- [x] part `link`: One link.
- [x] part `list`: The list of links.
- [x] part `navigation`: The native nav element.

### `bx-primary-navigation`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-primary-navigation--on-brand`
- [x] the classes of its parts: `__link`, `__list`
- [ ] the states it styles by attribute: `aria-current`
