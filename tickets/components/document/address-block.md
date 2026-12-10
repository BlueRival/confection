# address-block

- Kind: component of the group document
- Element: `src/components/document/address-block`
- Spec file: `src/components/document/address-block/address-block.spec.ts`
- Run: `npm run test:elements -- src/components/document/address-block/address-block.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Its stylesheet styles the class `bx-address-block`
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### Stylesheet

- [ ] modifier `.bx-address-block--compact`
- [ ] modifier `.bx-address-block--window`
- [ ] the classes of its parts: `__label`, `__line`, `__name`
