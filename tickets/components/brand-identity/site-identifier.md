# site-identifier

- Kind: component of the group brand-identity
- Element: `src/components/brand-identity/site-identifier`
- Spec file: `src/components/brand-identity/site-identifier/site-identifier.spec.ts`
- Run: `npm run test:elements -- src/components/brand-identity/site-identifier/site-identifier.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-site-identifier`
- [x] Renders `bx-site-identifier` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-site-identifier`: settings

- [x] `account` (`string`, default `''`): what it changes; the attribute `account`
- [ ] `links` (`IdentifierLink[]`, default `[]`): what it changes
- [x] `product` (`string`, default `''`): what it changes; the attribute `product`
- [x] `statement` (`string`, default `''`): what it changes; the attribute `statement`

### `bx-site-identifier`: slots

- [x] slot `logo`: An `img` with the logo, supplied by the consumer and used as supplied.

### `bx-site-identifier`: parts

- [x] part `account`: The account name.
- [x] part `base`: The site identifier block.
- [x] part `identity`: The row that holds the logo, the account name, and the product.
- [x] part `inner`: The column that holds the identity, the links, and the statement.
- [x] part `link`: One link.
- [x] part `links`: The list of links.
- [x] part `product`: The parent or product name, when `product` is set.
- [x] part `statement`: The official-site statement, when `statement` is set.

### `bx-site-identifier`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] the classes of its parts: `__account`, `__identity`, `__inner`, `__link`, `__links`, `__logo`, `__product`, `__statement`
