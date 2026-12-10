# report-section

- Kind: component of the group document
- Element: `src/components/document/report-section`
- Spec file: `src/components/document/report-section/report-section.spec.ts`
- Run: `npm run test:elements -- src/components/document/report-section/report-section.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Its stylesheet styles the class `bx-report-section`
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### Stylesheet

- [ ] modifier `.bx-report-section--opening`
- [ ] modifier `.bx-report-section__heading--level-2`
- [ ] modifier `.bx-report-section__heading--level-3`
- [ ] the classes of its parts: `__conclusion`, `__evidence`, `__eyebrow`, `__heading`, `__heading--level-2`, `__heading--level-3`, `__next-step`, `__source`, `__subsection`, `__subsections`
