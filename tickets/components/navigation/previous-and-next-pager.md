# previous-and-next-pager

- Kind: component of the group navigation
- Element: `src/components/navigation/previous-and-next-pager`
- Spec file: `src/components/navigation/previous-and-next-pager/previous-and-next-pager.spec.ts`
- Run: `npm run test:elements -- src/components/navigation/previous-and-next-pager/previous-and-next-pager.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-previous-and-next-pager`
- [x] Renders `bx-previous-and-next-pager` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-previous-and-next-pager`: settings

- [x] `label` (`string`, default `'Previous and next pages'`): what it changes; the attribute `label`
- [x] `next` (`string`, default `''`): what it changes; the attribute `next`
- [x] `nextHref` (`string`, default `'#'`): what it changes; the attribute `next-href`
- [x] `previous` (`string`, default `''`): what it changes; the attribute `previous`
- [x] `previousHref` (`string`, default `'#'`): what it changes; the attribute `previous-href`

### `bx-previous-and-next-pager`: parts

- [x] part `base`: The `nav` element, and the container that the narrow range responds to.
- [x] part `direction`: The word "Previous" or "Next" with its arrow.
- [x] part `link`: A link to the previous or the next page.
- [x] part `next`: The next link. It also has the part `link`.
- [x] part `previous`: The previous link. It also has the part `link`.
- [x] part `title`: The title of the target page.

### `bx-previous-and-next-pager`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-previous-and-next-pager__link--next`
- [x] modifier `.bx-previous-and-next-pager__link--previous`
- [x] the classes of its parts: `__direction`, `__icon`, `__link`, `__link--next`, `__link--previous`, `__title`
