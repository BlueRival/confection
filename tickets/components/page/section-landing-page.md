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
- [x] `eyebrow` (`string`, default `''`): what it changes; the attribute `eyebrow`
- [ ] `groups` (`LandingGroup[]`, default `[]`): what it changes
- [x] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [x] `headingLevel` (`number`, default `1`): what it changes; the attribute `heading-level`, which the component writes back
- [x] `label` (`string`, default `'Pages in this section'`): what it changes; the attribute `label`
- [x] `lead` (`string`, default `''`): what it changes; the attribute `lead`

### `bx-section-landing-page`: slots

- [ ] the default slot: The cards, as `bx-section-landing-card` tags, or the groups, as `bx-section-landing-group` tags. The page draws them.
- [x] slot `breadcrumb`: The path to this page, a `bx-breadcrumb`.
- [x] slot `footer`: One sentence that points to help or to a parent section. Put it in a `span`.

### `bx-section-landing-page`: parts

- [x] part `base`: The page.
- [x] part `breadcrumb`: The region of the breadcrumb.
- [x] part `card`: One card.
- [x] part `card-count`: The line that says how many pages are inside.
- [x] part `card-link`: The link of a card. It covers the whole card.
- [x] part `card-title`: The heading of a card. It holds the link and the arrow.
- [x] part `eyebrow`: The line above the section name.
- [x] part `footer`: The closing sentence.
- [x] part `grid`: The grid of cards.
- [x] part `group`: One set of cards, a section named by its heading.
- [x] part `group-title`: The heading of a group.
- [x] part `header`: The group of the eyebrow, the section name, and the intro.
- [x] part `intro`: The sentence about the section.
- [x] part `title`: The section name, the `h1` of the page.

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

- [x] the classes of its parts: `__arrow`, `__card`, `__card-content`, `__card-title`, `__footer`, `__group`, `__header`, `__link`, `__meta`
