# decision-request

- Kind: component of the group document
- Element: `src/components/document/decision-request`
- Spec file: `src/components/document/decision-request/decision-request.spec.ts`
- Run: `npm run test:elements -- src/components/document/decision-request/decision-request.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Its stylesheet styles the class `bx-decision-request`
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### Stylesheet

- [ ] modifier `.bx-decision-request__option--recommended`
- [ ] the classes of its parts: `__approval`, `__approval-field`, `__approval-label`, `__approval-line`, `__context`, `__eyebrow`, `__fact`, `__facts`, `__label`, `__no-decision`, `__option--recommended`, `__options`, `__question`, `__recommendation`, `__value`
