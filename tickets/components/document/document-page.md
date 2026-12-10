# document-page

- Kind: component of the group document
- Element: `src/components/document/document-page`
- Spec file: `src/components/document/document-page/document-page.spec.ts`
- Run: `npm run test:elements -- src/components/document/document-page/document-page.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Its stylesheet styles the class `bx-document-page`
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### Stylesheet

- [ ] modifier `.bx-document-page--compact-margins`
- [ ] modifier `.bx-document-page--inset-band`
- [ ] modifier `.bx-document-page--narrow-margins`
- [ ] modifier `.bx-document-page--tabloid`
- [ ] the classes of its parts: `__band`, `__body`, `__canvas`, `__figure`, `__figure-list`, `__figures`, `__figures-period`, `__footer`, `__header`
