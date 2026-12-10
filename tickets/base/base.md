# base

- Kind: base stylesheet
- Element: `src/components/base`
- Spec file: `src/components/base/base.spec.ts`
- Run: `npm run test:elements -- src/components/base/base.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Its rules are in the layer `bx.base`
- [x] It reads only custom properties that exist

## Tests to write

- [ ] The defaults of the document: box sizing, the colors and the type of the body
- [ ] The defaults of each element it styles: headings, links, lists, tables, form controls, media
- [ ] The focus ring, and reduced motion
