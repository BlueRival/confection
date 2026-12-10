# signature-block

- Kind: component of the group document
- Element: `src/components/document/signature-block`
- Spec file: `src/components/document/signature-block/signature-block.spec.ts`
- Run: `npm run test:elements -- src/components/document/signature-block/signature-block.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Its stylesheet styles the class `bx-signature-block`
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### Stylesheet

- [ ] modifier `.bx-signature-block--approval`
- [ ] the classes of its parts: `__closing`, `__date`, `__name`, `__office`, `__signer`, `__signers`, `__space`, `__title`
