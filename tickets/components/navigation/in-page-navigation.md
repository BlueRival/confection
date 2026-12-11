# in-page-navigation

- Kind: component of the group navigation
- Element: `src/components/navigation/in-page-navigation`
- Spec file: `src/components/navigation/in-page-navigation/in-page-navigation.spec.ts`
- Run: `npm run test:elements -- src/components/navigation/in-page-navigation/in-page-navigation.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-in-page-navigation`
- [x] Renders `bx-in-page-navigation` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-in-page-navigation`: settings

- [x] `current` (`string`, default `''`): what it changes; the attribute `current`, which the component writes back
- [x] `heading` (`string`, default `'On this page'`): what it changes; the attribute `heading`
- [ ] `items` (`InPageItem[]`, default `[]`): what it changes
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `sticky` (`boolean`, default `false`): what it changes; the attribute `sticky`, which the component writes back

### `bx-in-page-navigation`: events

- [ ] `bx-section-change` (detail `{ id: string; }`): The section in view changed. `detail.id` is the id of the section.

### `bx-in-page-navigation`: parts

- [x] part `heading`: The "On this page" heading.
- [x] part `item`: One list item.
- [x] part `link`: One link. The current one has aria-current="location".
- [x] part `list`: The list of links.
- [x] part `nav`: The nav element.

### `bx-in-page-navigation`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-in-page-navigation--sticky`
- [x] modifier `.bx-in-page-navigation__item--nested`
- [ ] the classes of its parts: `__aside`, `__content`, `__heading`, `__item`, `__item--nested`, `__layout`, `__link`, `__list`
- [ ] the states it styles by attribute: `aria-current`
