# findings-summary

- Kind: component of the group document
- Element: `src/components/document/findings-summary`
- Spec file: `src/components/document/findings-summary/findings-summary.spec.ts`
- Run: `npm run test:elements -- src/components/document/findings-summary/findings-summary.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Its stylesheet styles the class `bx-findings-summary`
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### Stylesheet

- [ ] modifier `.bx-findings-summary__chart-fill--critical`
- [ ] modifier `.bx-findings-summary__chart-fill--high`
- [ ] modifier `.bx-findings-summary__chart-fill--low`
- [ ] modifier `.bx-findings-summary__chart-fill--medium`
- [ ] the classes of its parts: `__chart`, `__chart-bar`, `__chart-fill`, `__chart-fill--critical`, `__chart-fill--high`, `__chart-fill--low`, `__chart-fill--medium`, `__chart-item`, `__chart-label`, `__chart-value`, `__note`, `__overdue`, `__scope`, `__severity-table`, `__top-findings`, `__total`
