# table-of-contents

- Kind: component of the group document
- Element: `src/components/document/table-of-contents`
- Spec file: `src/components/document/table-of-contents/table-of-contents.spec.ts`
- Run: `npm run test:elements -- src/components/document/table-of-contents/table-of-contents.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Its stylesheet styles the class `bx-table-of-contents`
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### Stylesheet

- [x] modifier `.bx-table-of-contents__entry--level-1`
- [x] modifier `.bx-table-of-contents__entry--level-2`
- [x] the classes of its parts: `__entry`, `__entry--level-1`, `__entry--level-2`, `__heading`, `__leader`, `__link`, `__list`, `__page`, `__title`
