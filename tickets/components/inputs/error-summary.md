# error-summary

- Kind: component of the group inputs
- Element: `src/components/inputs/error-summary`
- Spec file: `src/components/inputs/error-summary/error-summary.spec.ts`
- Run: `npm run test:elements -- src/components/inputs/error-summary/error-summary.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-error-summary`
- [x] Renders `bx-error-summary` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-error-summary`: settings

- [ ] `errors` (`{ href: string; message: string; }[]`, default `[]`): what it changes
- [ ] `heading` (`string`, default `'There is a problem'`): what it changes; the attribute `heading`

### `bx-error-summary`: events

- [ ] `bx-select-error` (detail `{ href: string; message: string; }`): When the user activates an error link. Cancelable. Detail: `{ href, message }`. Cancel it to handle the move to the field yourself.

### `bx-error-summary`: methods

- [ ] `focusSummary() => Promise<void>`: what it does

### `bx-error-summary`: parts

- [ ] part `heading`: The heading.
- [ ] part `link`: One error link.
- [ ] part `list`: The list of errors.
- [ ] part `summary`: The box. It has the alert role and takes focus.

### `bx-error-summary`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] the classes of its parts: `__header`, `__heading`, `__icon`, `__link`, `__list`
