# atkinson-hyperlegible-next

- Kind: font family
- Element: `builder/stock/fonts/atkinson-hyperlegible-next`
- Spec file: `builder/stock/fonts/atkinson-hyperlegible-next/atkinson-hyperlegible-next.spec.ts`
- Run: `npm run test:elements -- builder/stock/fonts/atkinson-hyperlegible-next/atkinson-hyperlegible-next.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Each face it lists has a font file in the folder
- [x] No font file is without a face
- [x] It comes with the text of its license

## Tests to write

- [ ] Each font file is a WOFF2 file
- [ ] The style, weight, and unicode range of each face are valid in an `@font-face` rule
- [ ] The faces cover every weight that the list of families states for the family
