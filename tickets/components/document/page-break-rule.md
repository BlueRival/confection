# page-break-rule

- Kind: component of the group document
- Element: `src/components/document/page-break-rule`
- Spec file: `src/components/document/page-break-rule/page-break-rule.spec.ts`
- Run: `npm run test:elements -- src/components/document/page-break-rule/page-break-rule.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Its stylesheet styles the class `bx-page-break-rule`
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### Stylesheet

- [ ] modifier `.bx-page-break-rule--annotated`
- [ ] modifier `.bx-page-break-rule--end-page`
- [ ] modifier `.bx-page-break-rule--keep-together`
- [ ] modifier `.bx-page-break-rule--keep-with-next`
- [ ] modifier `.bx-page-break-rule--start-new-page`
- [ ] the classes of its parts: `__marker`
