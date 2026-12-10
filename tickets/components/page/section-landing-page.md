# section-landing-page

- Kind: component of the group page
- Element: `src/components/page/section-landing-page`
- Spec file: `src/components/page/section-landing-page/section-landing-page.spec.ts`
- Run: `npm run test:elements -- src/components/page/section-landing-page/section-landing-page.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-section-landing-page`, `bx-section-landing-card`, `bx-section-landing-group`
- [x] Renders `bx-section-landing-page` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-section-landing-page`: settings

- [ ] `cards` (`LandingCard[]`, default `[]`): what it changes
- [ ] `eyebrow` (`string`, default `''`): what it changes; the attribute `eyebrow`
- [ ] `groups` (`LandingGroup[]`, default `[]`): what it changes
- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `headingLevel` (`number`, default `1`): what it changes; the attribute `heading-level`, which the component writes back
- [ ] `label` (`string`, default `'Pages in this section'`): what it changes; the attribute `label`
- [ ] `lead` (`string`, default `''`): what it changes; the attribute `lead`

### `bx-section-landing-page`: slots

- [ ] the default slot: The cards, as `bx-section-landing-card` tags, or the groups, as `bx-section-landing-group` tags. The page draws them.
- [ ] slot `breadcrumb`: The path to this page, a `bx-breadcrumb`.
- [ ] slot `footer`: One sentence that points to help or to a parent section. Put it in a `span`.

### `bx-section-landing-page`: parts

- [ ] part `base`: The page.
- [ ] part `breadcrumb`: The region of the breadcrumb.
- [ ] part `card`: One card.
- [ ] part `card-count`: The line that says how many pages are inside.
- [ ] part `card-link`: The link of a card. It covers the whole card.
- [ ] part `card-title`: The heading of a card. It holds the link and the arrow.
- [ ] part `eyebrow`: The line above the section name.
- [ ] part `footer`: The closing sentence.
- [ ] part `grid`: The grid of cards.
- [ ] part `group`: One set of cards, a section named by its heading.
- [ ] part `group-title`: The heading of a group.
- [ ] part `header`: The group of the eyebrow, the section name, and the intro.
- [ ] part `intro`: The sentence about the section.
- [ ] part `title`: The section name, the `h1` of the page.

### `bx-section-landing-page`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### `bx-section-landing-card`: settings

- [ ] `description` (`string`, default `''`): what it changes; the attribute `description`
- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `href` (`string`, default `''`): what it changes; the attribute `href`
- [ ] `meta` (`string`, default `''`): what it changes; the attribute `meta`

### `bx-section-landing-card`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### `bx-section-landing-group`: settings

- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`

### `bx-section-landing-group`: slots

- [ ] the default slot: The cards, as `bx-section-landing-card` tags. The page draws them.

### `bx-section-landing-group`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] the classes of its parts: `__arrow`, `__card`, `__card-content`, `__card-title`, `__footer`, `__group`, `__header`, `__link`, `__meta`
