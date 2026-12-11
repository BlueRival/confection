# document-control-block

- Kind: component of the group document
- Element: `src/components/document/document-control-block`
- Spec file: `src/components/document/document-control-block/document-control-block.spec.ts`
- Run: `npm run test:elements -- src/components/document/document-control-block/document-control-block.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Its stylesheet styles the class `bx-document-control-block`
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### Stylesheet

- [x] modifier `.bx-document-control-block__value--approved`
- [x] modifier `.bx-document-control-block__value--draft`
- [x] modifier `.bx-document-control-block__value--figure`
- [ ] modifier `.bx-document-control-block__value--in-review`
- [x] modifier `.bx-document-control-block__value--retired`
- [ ] the classes of its parts: `__fact`, `__facts`, `__label`, `__value`, `__value--approved`, `__value--draft`, `__value--figure`, `__value--in-review`, `__value--retired`
