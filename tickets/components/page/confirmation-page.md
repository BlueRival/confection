# confirmation-page

- Kind: component of the group page
- Element: `src/components/page/confirmation-page`
- Spec file: `src/components/page/confirmation-page/confirmation-page.spec.ts`
- Run: `npm run test:elements -- src/components/page/confirmation-page/confirmation-page.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-confirmation-page`
- [x] Renders `bx-confirmation-page` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-confirmation-page`: settings

- [x] `email` (`string`, default `''`): what it changes; the attribute `email`
- [x] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [x] `headingLevel` (`number`, default `1`): what it changes; the attribute `heading-level`, which the component writes back
- [ ] `links` (`ConfirmationLink[]`, default `[]`): what it changes
- [x] `nextHeading` (`string`, default `'What happens next'`): what it changes; the attribute `next-heading`
- [x] `reference` (`string`, default `''`): what it changes; the attribute `reference`
- [x] `referenceLabel` (`string`, default `'Request'`): what it changes; the attribute `reference-label`

### `bx-confirmation-page`: slots

- [x] the default slot: What happens next: an ordered list of 2 to 5 steps.
- [ ] slot `banner`: A banner along the top edge.
- [ ] slot `footer`: The app footer, a `bx-app-footer`.
- [ ] slot `header`: The app header, a `bx-app-header`.

### `bx-confirmation-page`: parts

- [ ] part `banner`: The region of the banner.
- [x] part `base`: The main landmark.
- [x] part `column`: The column that holds the panel, the receipt, the next steps, and the links.
- [ ] part `footer`: The region of the footer.
- [ ] part `header`: The region of the header.
- [x] part `icon`: The success icon.
- [x] part `link`: One link onward.
- [x] part `links`: The list of links onward.
- [x] part `next`: The region of the next steps.
- [x] part `next-title`: The heading of the next steps.
- [x] part `panel`: The success panel.
- [x] part `receipt`: The line that says where the confirmation email went.
- [x] part `reference`: The line that holds the reference label and the number.
- [x] part `reference-number`: The reference number.
- [ ] part `skip-link`: The link that moves focus to the main region. It is drawn when the page has a banner or a header.
- [x] part `title`: The heading element.

### `bx-confirmation-page`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] the classes of its parts: `__body`, `__column`, `__icon`, `__links`, `__next`, `__panel`, `__receipt`, `__reference`, `__reference-number`, `__title`
