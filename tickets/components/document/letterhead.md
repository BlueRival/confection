# letterhead

- Kind: component of the group document
- Element: `src/components/document/letterhead`
- Spec file: `src/components/document/letterhead/letterhead.spec.ts`
- Run: `npm run test:elements -- src/components/document/letterhead/letterhead.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Its stylesheet styles the class `bx-letterhead`
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### Stylesheet

- [x] modifier `.bx-letterhead--preview`
- [x] the classes of its parts: `__body`, `__header`, `__logo`, `__page`, `__rule`, `__sender`
