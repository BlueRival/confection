# error-page

- Kind: component of the group page
- Element: `src/components/page/error-page`
- Spec file: `src/components/page/error-page/error-page.spec.ts`
- Run: `npm run test:elements -- src/components/page/error-page/error-page.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-error-page`, `bx-error-page-help-item`
- [x] Renders `bx-error-page` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-error-page`: settings

- [x] `code` (`string`, default `''`): what it changes; the attribute `code`
- [x] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [x] `headingLevel` (`number`, default `1`): what it changes; the attribute `heading-level`, which the component writes back
- [x] `helpHeading` (`string`, default `'Get help'`): what it changes; the attribute `help-heading`
- [x] `helpText` (`string`, default `''`): what it changes; the attribute `help-text`
- [x] `reference` (`string`, default `''`): what it changes; the attribute `reference`
- [ ] `time` (`string`, default `''`): what it changes; the attribute `time`

### `bx-error-page`: slots

- [x] the default slot: The explanation: what happened and what the user can do, in 1 to 3 sentences. Add the ways to get help as `bx-error-page-help-item` tags.
- [x] slot `actions`: The primary button and the tertiary link.

### `bx-error-page`: parts

- [x] part `actions`: The row of actions.
- [x] part `base`: The page.
- [x] part `code`: The short label above the title, such as "Error 404".
- [x] part `help`: The help block.
- [x] part `help-item`: One way to get help.
- [x] part `help-list`: The list of ways to get help.
- [x] part `help-text`: The line under the help heading.
- [x] part `help-title`: The heading of the help block.
- [x] part `main`: The region that holds the code, the title, the explanation, and the actions.
- [x] part `reference`: The line that holds the reference code and the time.
- [x] part `reference-code`: The reference code.
- [x] part `text`: The explanation.
- [x] part `title`: The heading element.

### `bx-error-page`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### `bx-error-page-help-item`: settings

- [ ] `iconName` (`string`, default `''`): what it changes; the attribute `icon-name`

### `bx-error-page-help-item`: slots

- [ ] the default slot: The way to get help: an address, a phone number, or the hours.

### `bx-error-page-help-item`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] the classes of its parts: `__actions`, `__code`, `__help`, `__help-content`, `__help-icon`, `__help-item`, `__help-list`, `__help-text`, `__help-title`, `__main`, `__reference`, `__reference-code`, `__text`, `__title`
