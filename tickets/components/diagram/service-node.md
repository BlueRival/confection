# service-node

- Kind: component of the group diagram
- Element: `src/components/diagram/service-node`
- Spec file: `src/components/diagram/service-node/service-node.spec.ts`
- Run: `npm run test:elements -- src/components/diagram/service-node/service-node.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Its stylesheet styles the class `bx-service-node`
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### Stylesheet

- [x] modifier `.bx-service-node--highlighted`
- [ ] modifier `.bx-service-node__status--error`
- [ ] modifier `.bx-service-node__status--info`
- [x] modifier `.bx-service-node__status--success`
- [x] modifier `.bx-service-node__status--warning`
- [ ] the classes of its parts: `__canvas`, `__detail`, `__label`, `__shape`, `__status--error`, `__status--info`, `__status--success`, `__status--warning`, `__status-icon`, `__status-text`
