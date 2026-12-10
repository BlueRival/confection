# link-list

- Kind: component of the group content
- Element: `src/components/content/link-list`
- Spec file: `src/components/content/link-list/link-list.spec.ts`
- Run: `npm run test:elements -- src/components/content/link-list/link-list.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-link-list`, `bx-link-list-item`
- [x] Renders `bx-link-list` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-link-list`: settings

- [ ] `compact` (`boolean`, default `false`): what it changes; the attribute `compact`, which the component writes back
- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `headingLevel` (`number`, default `2`): what it changes; the attribute `heading-level`, which the component writes back
- [ ] `links` (`LinkListLink[]`, default `[]`): what it changes

### `bx-link-list`: slots

- [ ] the default slot: The links: `bx-link-list-item` elements.

### `bx-link-list`: parts

- [ ] part `base`: The `nav` element.
- [ ] part `description`: The line under a link that says what is behind it.
- [ ] part `item`: One list item, an `li` element.
- [ ] part `link`: The link.
- [ ] part `list`: The list of links, a `ul` element.
- [ ] part `title`: The heading, at `heading-level`.

### `bx-link-list`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### `bx-link-list-item`: settings

- [ ] `description` (`string`, default `''`): what it changes; the attribute `description`
- [ ] `external` (`boolean`, default `false`): what it changes; the attribute `external`, which the component writes back
- [ ] `href` (`string`, default `''`): what it changes; the attribute `href`

### `bx-link-list-item`: slots

- [ ] the default slot: The link text.

### `bx-link-list-item`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-link-list--compact`
- [ ] the classes of its parts: `__description`, `__icon`, `__item`, `__link`, `__list`, `__title`
