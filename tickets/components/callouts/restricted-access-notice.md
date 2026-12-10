# restricted-access-notice

- Kind: component of the group callouts
- Element: `src/components/callouts/restricted-access-notice`
- Spec file: `src/components/callouts/restricted-access-notice/restricted-access-notice.spec.ts`
- Run: `npm run test:elements -- src/components/callouts/restricted-access-notice/restricted-access-notice.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-restricted-access-notice`
- [x] Renders `bx-restricted-access-notice` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-restricted-access-notice`: settings

- [ ] `contact` (`string`, default `''`): what it changes; the attribute `contact`
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `request` (`boolean`, default `false`): what it changes; the attribute `request`, which the component writes back
- [ ] `sourceHref` (`string`, default `''`): what it changes; the attribute `source-href`
- [ ] `sourceText` (`string`, default `''`): what it changes; the attribute `source-text`
- [ ] `statement` (`string`, default `''`): what it changes; the attribute `statement`
- [ ] `variant` (`string`, default `'page'`): what it changes; the attribute `variant`, which the component writes back

### `bx-restricted-access-notice`: slots

- [ ] the default slot: Extra content below the notice, such as the acknowledgment form of an export.

### `bx-restricted-access-notice`: parts

- [ ] part `base`: The notice.
- [ ] part `contact`: The line that says how to ask for access and who answers questions.
- [ ] part `content`: The region that holds the label, the statement, the source, and the contact.
- [ ] part `extra`: The region that holds the default slot.
- [ ] part `icon`: The lock icon.
- [ ] part `label`: The short name of the restriction.
- [ ] part `marker`: The lock and the word "Restricted" of the `marker` variant.
- [ ] part `source`: The line that holds the policy link.
- [ ] part `statement`: Who may use the content and what they must not do.

### `bx-restricted-access-notice`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-restricted-access-notice--document`
- [ ] modifier `.bx-restricted-access-notice--section`
- [ ] the classes of its parts: `__acknowledge`, `__contact`, `__content`, `__document-label`, `__icon`, `__label`, `__marker`, `__marker-icon`, `__source`, `__statement`
