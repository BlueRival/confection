# language-selector

- Kind: component of the group navigation
- Element: `src/components/navigation/language-selector`
- Spec file: `src/components/navigation/language-selector/language-selector.spec.ts`
- Run: `npm run test:elements -- src/components/navigation/language-selector/language-selector.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-language-selector`
- [x] Renders `bx-language-selector` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-language-selector`: settings

- [x] `compact` (`boolean`, default `false`): what it changes; the attribute `compact`, which the component writes back
- [x] `label` (`string`, default `'Language'`): what it changes; the attribute `label`
- [ ] `languages` (`Language[]`, default `structuredClone(DEFAULTS.languages)`): what it changes
- [ ] `storageKey` (`string`, default `''`): what it changes; the attribute `storage-key`
- [ ] `value` (`string`, default `''`): what it changes; the attribute `value`, which the component writes back

### `bx-language-selector`: events

- [ ] `bx-language-change` (detail `{ code: string; label: string; }`): The language changed. `detail.code` is the language code and `detail.label` is its name.

### `bx-language-selector`: parts

- [x] part `icon`: The chevron.
- [x] part `label`: The "Language" label.
- [x] part `select`: The native select.

### `bx-language-selector`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] the classes of its parts: `__label`
