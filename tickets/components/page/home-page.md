# home-page

- Kind: component of the group page
- Element: `src/components/page/home-page`
- Spec file: `src/components/page/home-page/home-page.spec.ts`
- Run: `npm run test:elements -- src/components/page/home-page/home-page.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-home-page`
- [x] Renders `bx-home-page` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-home-page`: settings

- [ ] `asideHeading` (`string`, default `''`): what it changes; the attribute `aside-heading`
- [ ] `asideLinkHref` (`string`, default `'#'`): what it changes; the attribute `aside-link-href`
- [ ] `asideLinkLabel` (`string`, default `''`): what it changes; the attribute `aside-link-label`
- [ ] `eyebrow` (`string`, default `''`): what it changes; the attribute `eyebrow`
- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `headingLevel` (`number`, default `1`): what it changes; the attribute `heading-level`, which the component writes back
- [ ] `helpHeading` (`string`, default `'Get help'`): what it changes; the attribute `help-heading`
- [ ] `lead` (`string`, default `''`): what it changes; the attribute `lead`
- [ ] `news` (`HomeNewsItem[]`, default `[]`): what it changes
- [ ] `newsHeading` (`string`, default `'Updates'`): what it changes; the attribute `news-heading`
- [ ] `newsLinkHref` (`string`, default `'#all-news'`): what it changes; the attribute `news-link-href`
- [ ] `newsLinkLabel` (`string`, default `'All updates'`): what it changes; the attribute `news-link-label`
- [ ] `tasks` (`HomeTask[]`, default `[]`): what it changes
- [ ] `tasksHeading` (`string`, default `'What do you want to do?'`): what it changes; the attribute `tasks-heading`

### `bx-home-page`: slots

- [ ] the default slot: The main task: a `bx-button`, and a `bx-link` for the second way in. They sit in the hero.
- [ ] slot `alerts`: Up to 2 `bx-alert-banner` tags above the hero.
- [ ] slot `figures`: The figures of the status panel, as `bx-stat-block` tags. Each is a list item.
- [ ] slot `help`: The help: the contact facts, the actions, and a note. The page draws the panel around them.
- [ ] slot `hero-aside`: The status of the service beside the heading of the status panel, normally a status pill.

### `bx-home-page`: parts

- [ ] part `alerts`: The region of the alerts.
- [ ] part `band`: The brand band along the top edge of the hero.
- [ ] part `base`: The page.
- [ ] part `eyebrow`: The line above the heading that names the owner of the service.
- [ ] part `figures`: The list of figures.
- [ ] part `help`: The section of the help.
- [ ] part `help-panel`: The panel that holds the help.
- [ ] part `help-title`: The heading of the help.
- [ ] part `hero`: The hero section.
- [ ] part `hero-lead`: The sentence about the service.
- [ ] part `hero-text`: The group of the eyebrow, the heading, the lead, and the main task.
- [ ] part `hero-title`: The heading, the `h1` of the page.
- [ ] part `main-task`: The region of the main task.
- [ ] part `status`: The status panel beside the hero text.
- [ ] part `status-link`: The link under the figures.
- [ ] part `status-title`: The heading of the status panel.
- [ ] part `task`: One task card.
- [ ] part `task-link`: The link of a task. It covers the card.
- [ ] part `top-tasks`: The section of the task cards.
- [ ] part `top-tasks-title`: The heading of the tasks.
- [ ] part `update`: One update.
- [ ] part `updates`: The section of the updates.
- [ ] part `updates-link`: The link to all updates.
- [ ] part `updates-title`: The heading of the updates.

### `bx-home-page`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-home-page__hero-body--solo`
- [ ] the classes of its parts: `__alerts`, `__figures`, `__help`, `__hero`, `__hero-actions`, `__hero-aside`, `__hero-body`, `__hero-body--solo`, `__hero-text`, `__lead`, `__news`, `__news-item`, `__news-title`, `__section`, `__section-header`, `__split`, `__task`, `__task-art`, `__task-content`, `__task-icon`, `__task-link`
