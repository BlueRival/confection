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

- [ ] `email` (`string`, default `''`): what it changes; the attribute `email`
- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `headingLevel` (`number`, default `1`): what it changes; the attribute `heading-level`, which the component writes back
- [ ] `links` (`ConfirmationLink[]`, default `[]`): what it changes
- [ ] `nextHeading` (`string`, default `'What happens next'`): what it changes; the attribute `next-heading`
- [ ] `reference` (`string`, default `''`): what it changes; the attribute `reference`
- [ ] `referenceLabel` (`string`, default `'Request'`): what it changes; the attribute `reference-label`

### `bx-confirmation-page`: slots

- [ ] the default slot: What happens next: an ordered list of 2 to 5 steps.
- [ ] slot `banner`: A banner along the top edge.
- [ ] slot `footer`: The app footer, a `bx-app-footer`.
- [ ] slot `header`: The app header, a `bx-app-header`.

### `bx-confirmation-page`: parts

- [ ] part `banner`: The region of the banner.
- [ ] part `base`: The main landmark.
- [ ] part `column`: The column that holds the panel, the receipt, the next steps, and the links.
- [ ] part `footer`: The region of the footer.
- [ ] part `header`: The region of the header.
- [ ] part `icon`: The success icon.
- [ ] part `link`: One link onward.
- [ ] part `links`: The list of links onward.
- [ ] part `next`: The region of the next steps.
- [ ] part `next-title`: The heading of the next steps.
- [ ] part `panel`: The success panel.
- [ ] part `receipt`: The line that says where the confirmation email went.
- [ ] part `reference`: The line that holds the reference label and the number.
- [ ] part `reference-number`: The reference number.
- [ ] part `skip-link`: The link that moves focus to the main region. It is drawn when the page has a banner or a header.
- [ ] part `title`: The heading element.

### `bx-confirmation-page`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] the classes of its parts: `__body`, `__column`, `__icon`, `__links`, `__next`, `__panel`, `__receipt`, `__reference`, `__reference-number`, `__title`
