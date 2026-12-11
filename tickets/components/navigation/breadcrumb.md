# breadcrumb

- Kind: component of the group navigation
- Element: `src/components/navigation/breadcrumb`
- Spec file: `src/components/navigation/breadcrumb/breadcrumb.spec.ts`
- Run: `npm run test:elements -- src/components/navigation/breadcrumb/breadcrumb.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-breadcrumb`, `bx-breadcrumb-item`
- [x] Renders `bx-breadcrumb` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-breadcrumb`: settings

- [x] `label` (`string`, default `'Breadcrumb'`): what it changes; the attribute `label`
- [ ] `trail` (`BreadcrumbLevel[]`, default `[]`): what it changes

### `bx-breadcrumb`: slots

- [ ] the default slot: The levels of the trail, as `bx-breadcrumb-item` tags, in order.

### `bx-breadcrumb`: parts

- [x] part `back`: The link to the parent page, shown in a narrow container.
- [x] part `base`: The `nav` element, and the container that the narrow range responds to.
- [x] part `current`: The last item, the current page.
- [x] part `item`: One level of the trail.
- [x] part `link`: The link to a parent level.
- [x] part `list`: The ordered list of the trail, shown in the default range and wider.

### `bx-breadcrumb`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### `bx-breadcrumb-item`: settings

- [ ] `href` (`string`, default `''`): what it changes; the attribute `href`, which the component writes back

### `bx-breadcrumb-item`: slots

- [ ] the default slot: The text of the level.

### `bx-breadcrumb-item`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] the classes of its parts: `__back`, `__current`, `__icon`, `__item`, `__link`, `__list`
