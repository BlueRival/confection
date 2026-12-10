# page-header-block

- Kind: component of the group page
- Element: `src/components/page/page-header-block`
- Spec file: `src/components/page/page-header-block/page-header-block.spec.ts`
- Run: `npm run test:elements -- src/components/page/page-header-block/page-header-block.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-page-header-block`
- [x] Renders `bx-page-header-block` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-page-header-block`: settings

- [ ] `account` (`string`, default `''`): what it changes; the attribute `account`
- [ ] `current` (`string`, default `''`): what it changes; the attribute `current`
- [ ] `links` (`HeaderLink[]`, default `[]`): what it changes
- [ ] `site` (`string`, default `''`): what it changes; the attribute `site`

### `bx-page-header-block`: slots

- [ ] the default slot: Navigation links, as `a` elements, for a consumer that does not set `links`.

### `bx-page-header-block`: parts

- [ ] part `account`: The account name.
- [ ] part `band`: The thin brand band at the top edge.
- [ ] part `bar`: The full-width bar on the brand background.
- [ ] part `base`: The header element.
- [ ] part `identity`: The group of the site name and the account name.
- [ ] part `layout`: The row that holds the identity and the navigation.
- [ ] part `link`: One link of the `links` property.
- [ ] part `links`: The list of links, or the region that holds the slotted links.
- [ ] part `nav`: The navigation element.
- [ ] part `site`: The site name.

### `bx-page-header-block`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] the classes of its parts: `__account`, `__bar`, `__identity`, `__layout`, `__link`, `__links`, `__site`
- [ ] the states it styles by attribute: `aria-current`
