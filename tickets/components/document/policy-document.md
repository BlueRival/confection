# policy-document

- Kind: component of the group document
- Element: `src/components/document/policy-document`
- Spec file: `src/components/document/policy-document/policy-document.spec.ts`
- Run: `npm run test:elements -- src/components/document/policy-document/policy-document.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Its stylesheet styles the class `bx-policy-document`
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### Stylesheet

- [x] modifier `.bx-policy-document__body--first`
- [x] the classes of its parts: `__body`, `__body--first`, `__clause`, `__clauses`, `__control-facts`, `__eyebrow`, `__heading`, `__logo`, `__section`, `__sections`, `__subclause`, `__subclauses`, `__term`, `__title`, `__title-block`
