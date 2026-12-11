# page-footer-block

- Kind: component of the group page
- Element: `src/components/page/page-footer-block`
- Spec file: `src/components/page/page-footer-block/page-footer-block.spec.ts`
- Run: `npm run test:elements -- src/components/page/page-footer-block/page-footer-block.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-page-footer-block`
- [x] Renders `bx-page-footer-block` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-page-footer-block`: settings

- [ ] `account` (`string`, default `''`): what it changes; the attribute `account`
- [ ] `groups` (`FooterGroup[]`, default `[]`): what it changes
- [x] `headingLevel` (`number`, default `2`): what it changes; the attribute `heading-level`, which the component writes back
- [x] `legal` (`string`, default `''`): what it changes; the attribute `legal`

### `bx-page-footer-block`: slots

- [x] slot `identifier`: An identifier that replaces the standard one.
- [x] slot `legal`: The legal line as rich content, such as a copyright with a link.

### `bx-page-footer-block`: parts

- [x] part `base`: The footer element.
- [x] part `column`: One group: a navigation with a heading and a list of links.
- [x] part `columns`: The grid of columns.
- [x] part `heading`: The group name.
- [x] part `identifier`: The standard site identifier.
- [x] part `legal`: The legal line.
- [x] part `link`: One link.
- [x] part `links`: The area on the subtle surface that holds the columns.
- [x] part `list`: The list of links of a group.

### `bx-page-footer-block`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] the classes of its parts: `__column`, `__columns`, `__heading`, `__legal`, `__link`, `__links`, `__list`
