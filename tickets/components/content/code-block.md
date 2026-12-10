# code-block

- Kind: component of the group content
- Element: `src/components/content/code-block`
- Spec file: `src/components/content/code-block/code-block.spec.ts`
- Run: `npm run test:elements -- src/components/content/code-block/code-block.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-code-block`
- [x] Renders `bx-code-block` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-code-block`: settings

- [ ] `bare` (`boolean`, default `false`): what it changes; the attribute `bare`, which the component writes back
- [ ] `fileName` (`string`, default `''`): what it changes; the attribute `file-name`
- [ ] `language` (`string`, default `''`): what it changes; the attribute `language`
- [ ] `maxLines` (`number`, default `0`): what it changes; the attribute `max-lines`
- [ ] `noCopy` (`boolean`, default `false`): what it changes; the attribute `no-copy`, which the component writes back
- [ ] `syntax` (`string`, default `''`): what it changes; the attribute `syntax`

### `bx-code-block`: methods

- [ ] `copy() => Promise<void>`: Writes the code to the clipboard, turns the icon of the button to a check named Copied, and announces it. Nothing changes when the write fails.

### `bx-code-block`: slots

- [ ] the default slot: The code, as plain text. The element draws it, so markup between the tags is not shown.

### `bx-code-block`: parts

- [ ] part `base`: The figure.
- [ ] part `code`: The `code` element that holds the text.
- [ ] part `copy`: The copy button.
- [ ] part `file`: The file name, in the code type, on one line. When it does not fit beside the language and the copy button it is cut at its start and begins with an ellipsis, and its full name is its accessible name and its title. Not drawn with `bare`.
- [ ] part `header`: The bar that holds the file name, the language, and the copy button. Not drawn with `bare`.
- [ ] part `language`: The language, by its plain name, on one line, never shortened.
- [ ] part `more`: The row under the code that holds the button that shows all lines. Drawn only when the code has more lines than `max-lines`.
- [ ] part `pre`: The scroll region, a `pre` element that takes keyboard focus.
- [ ] part `status`: The visually hidden region that announces "Copied".
- [ ] part `toggle`: The button that shows all lines, and then the first lines again.

### `bx-code-block`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-code-block--bare`
- [ ] modifier `.bx-code-block__syntax--attribute`
- [ ] modifier `.bx-code-block__syntax--comment`
- [ ] modifier `.bx-code-block__syntax--function`
- [ ] modifier `.bx-code-block__syntax--keyword`
- [ ] modifier `.bx-code-block__syntax--number`
- [ ] modifier `.bx-code-block__syntax--property`
- [ ] modifier `.bx-code-block__syntax--punctuation`
- [ ] modifier `.bx-code-block__syntax--string`
- [ ] modifier `.bx-code-block__syntax--tag`
- [ ] the classes of its parts: `__code`, `__copy`, `__file`, `__header`, `__language`, `__more`, `__pre`, `__status`, `__syntax`, `__syntax--attribute`, `__syntax--comment`, `__syntax--function`, `__syntax--keyword`, `__syntax--number`, `__syntax--property`, `__syntax--punctuation`, `__syntax--string`, `__syntax--tag`
- [ ] the states it styles by attribute: `data-copied`
