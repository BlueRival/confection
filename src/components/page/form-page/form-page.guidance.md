## When to use

- A page where the user answers questions, such as a step of a `multi-step-form`.
- A single form, such as a contact form or a budget alert form.
- The `check-your-answers` page.

## When not to use

- A sign-in page: use `sign-in-page`.
- A page that shows the result of a submission: use `confirmation-page`.
- A page where the user compares or filters many records: use a table page.
- A settings page with several independent groups: use tabs, each tab holding a form page region.

## Content rules

1. The heading is a question or a plain noun phrase: "Request a service project", "Which environment do you need?".
2. The lead is one paragraph of at most 2 sentences.
3. The submit button names the result: "Continue", "Submit request", "Save budget".
4. The aside has a heading "Get help" and at most 3 links.
5. Required fields have no marker. Optional fields say "(optional)" in the label.

## Accessibility

- 1.3.1 Info and relationships: one `main` landmark, one `h1`, and fields inside a `form`. The heading is a real heading at the level of `heading-level` (1 to 6, default 1).
- 2.4.1 Bypass blocks: the skip link reaches the `main` landmark.
- 1.4.10 Reflow: the column works at 320 CSS pixels with no horizontal scroll.
- 1.4.4 Resize text: the 62ch measure grows with the text size.
- 2.4.2 Page titled: the title states the page and the error state.
- 3.3.1, 3.3.3: each error shows in the `error-summary` and in an `inline-validation-message` by its field.
- ARIA pattern: None.

## Related items

- `form-layout`: fields in columns, for short fields that belong together.
- `multi-step-form`, `check-your-answers`, `address-entry`: the layouts and components this layout holds.
- `breadcrumb`, `button`, `error-summary`, `form-field`, `app-header`, `app-footer`: the parts.
- `confirmation-page`: the page after submit.
- `sign-in-page`: the layout for sign-in.
