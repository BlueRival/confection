# breakpoints-grid

- Kind: token group (the stock holds it)
- Element: `builder/stock/tokens/primitive/breakpoints-grid.tokens.json`
- Spec file: `builder/stock/tokens/primitive/breakpoints-grid.tokens.spec.ts`
- Run: `npm run test:elements -- builder/stock/tokens/primitive/breakpoints-grid.tokens.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Its tokens are written to the token files of the group
- [x] Each token has a custom property

## Tests to write

- [ ] Each value is of the type that its token states
- [ ] Each alias names a token that exists
- [ ] The custom property of each token has the value of the token
- [ ] A config that leaves the group out or overrides it
