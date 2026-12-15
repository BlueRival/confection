## When to use

- The last page of a `multi-step-form`.
- Any form whose submission the user cannot undo, such as a project request, a storefront, or an order.
- Any form with a legal declaration, such as a statement that the information is true.

## When not to use

- A form with 1 or 2 fields: validate on submit and show the result.
- A read-only record the user is only viewing: use a `key-value-list` on the record page.
- A page shown after submit: use `confirmation-page`.
- A comparison of many records: use `data-table`.

## Content rules

1. The key repeats the question in 1 to 4 words: "Workload name", "Monthly budget".
2. The value shows the answer in the words the user chose: "Production" for the Production option, "$12,000.00" for 12000.
3. The Change link text is "Change". Its visually hidden text names the question: "Change workload name".
4. A skipped optional question shows "Not provided" and the link text "Add" with the visually hidden question name.
5. A long answer wraps. It is never cut.
6. The declaration states what the user agrees to in one sentence: "I confirm that the information in this request is correct and that my account has approved it."
7. The submit button names the action: "Submit request".

## Accessibility

- 1.3.1 Info and relationships: each section is a heading followed by a description list. Keys and values are `dt` and `dd` elements.
- 2.4.4 Link purpose (in context): every Change link has visually hidden text that names the question.
- 2.4.6 Headings and labels: each section has a heading, and the page has 1 `h1`. The page heading is at the level of `heading-level` of `cf-check-your-answers` (1 to 6, default 1), and a section heading is at the level of `heading-level` of its `cf-check-your-answers-section` (default 2).
- 3.3.4 Error prevention (legal, financial, data): the user can review, change, and confirm before submit.
- 2.5.8 Target size: the Change link has a hit area of at least 24 by 24 CSS pixels, and 44 px on `narrow`.
- ARIA pattern: None.

## Related items

- `key-value-list`: the rows.
- `multi-step-form`: the steps that the Change links open.
- `confirmation-page`: the page after Submit.
- `checkbox`, `button`, `section-heading`: the parts.
