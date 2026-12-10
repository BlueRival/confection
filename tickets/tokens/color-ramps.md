# color-ramps

- Kind: token group (the engines make it from the config)
- Element: `builder/lib/engines/color-ramps.tokens.ts`
- Spec file: `builder/lib/engines/color-ramps.tokens.spec.ts`
- Run: `npm run test:elements -- builder/lib/engines/color-ramps.tokens.spec.ts`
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
- [ ] Each setting of the config that changes the group, on its edge values
