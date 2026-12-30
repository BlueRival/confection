## When to use

- The first page of a company digital service that people open from a link, a search, or the company home page, such as Example Company Services.
- A service with 1 main task and up to 6 other common tasks.
- A service that needs a place for outage notices, news, and contact details.

## When not to use

- A page that introduces 1 section of a larger service: use `section-landing-page`.
- A page for signed-in users that shows their data: use a `metric-strip` over a `grid` of `card`s.
- A page for 1 task only: start the task and use `form-page` or `multi-step-form`.
- A campaign or event page: use the company website templates.

## Content rules

1. The `h1` is the name of the service as people know it: "Example Company Services". It does not include a slogan.
2. The lead says what the service does and for whom, in plain language: "Request, secure, and manage Google Cloud projects for your account."
3. The main task is a verb and a noun: "Request a project". There is 1 main task.
4. Task card titles name the task as a verb phrase: "Check a budget". Each card text is 1 sentence with a figure when there is one: "Most requests are approved within 2 business days."
5. Task cards are in descending order of how many people use them. The most used task is first.
6. Update titles state what changed. The date is in the form "October 28, 2026".
7. The help section gives an address, the hours, and the time to expect an answer. It never says "contact us" alone.

## Accessibility

- 2.4.1 Bypass blocks: the skip link of the shell moves focus to the `main` region.
- 1.3.1 Info and relationships: the hero is a `section` named by the `h1`. Each other section is named by its `h2`. Task cards, updates, and help items use `h3` for their titles.
- 1.3.1 Info and relationships: the heading of the page is `heading-level` (1 to 6, default 1). The sections are 1 level below it, and the task cards and the updates are 2 levels below it.
- 2.4.4 Link purpose: each card link names its task, and the whole card is the target.
- 1.4.1 Use of color: the status is shown in words in the `status`.
- 4.1.3 Status messages: an alert that appears after load has `role="alert"` for error and `role="status"` for the others, as `alert-banner` provides.
- 1.4.10 Reflow: 1 column at 320 CSS pixels.
- 2.5.8 Target size: card links and buttons are at least 44 px on narrow and default screens.
- ARIA pattern: None.

## Related items

- `app-shell`: the frame, with no side navigation.
- `alert-banner`, `button`, `card`, `status`, `key-value-list`: the parts.
- `section-landing-page`: the home of 1 section.
- `search-results-page`: where the header search leads.
