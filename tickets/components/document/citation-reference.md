# citation-reference

- Kind: component of the group document
- Element: `src/components/document/citation-reference`
- Spec file: `src/components/document/citation-reference/citation-reference.spec.ts`
- Run: `npm run test:elements -- src/components/document/citation-reference/citation-reference.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Its stylesheet styles the class `bx-citation-reference`
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### Stylesheet

- [x] modifier `.bx-citation-reference__marker--raised`
- [x] the classes of its parts: `__backlink`, `__detail`, `__entry`, `__heading`, `__list`, `__marker`, `__marker--raised`, `__title`, `__url`
