# revision-history-table

- Kind: component of the group document
- Element: `src/components/document/revision-history-table`
- Spec file: `src/components/document/revision-history-table/revision-history-table.spec.ts`
- Run: `npm run test:elements -- src/components/document/revision-history-table/revision-history-table.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Its stylesheet styles the class `bx-revision-history-table`
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### Stylesheet

- [x] modifier `.bx-revision-history-table__row--current`
- [x] the classes of its parts: `__current`, `__date`, `__heading`, `__row`, `__row--current`, `__version`
