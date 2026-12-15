## When to use

- The page after a user submits a request, an application, or a payment.
- The page after a user completes a task that other people will act on, such as an approval request.

## When not to use

- A result that needs no explanation, such as a saved setting: use a `toast`.
- A failed task: use `error-page`.
- A long report of results: use a table page.
- The signed-out page: use `sign-in-page`.

## Content rules

1. The title states what was done: "Request submitted", "Application received".
2. The reference line is the label and number: "Request REQ-2026-04817".
3. Each step says who acts and when: "The Example Company support team reviews your request within 2 business days."
4. The steps are in the order they happen.
5. The email line states the address: "We sent a confirmation to dana.ortiz@example.com."
6. Links onward name their destinations: "View your requests", "Request another project".
7. The page does not thank the user and does not use exclamation marks.

## Accessibility

- 1.3.1 Info and relationships: the panel title is the `h1`, the steps are an `ol`, and the page has a `main` landmark.
- 1.3.1 Info and relationships: the title is a real heading. The `heading-level` setting (1 to 6, default 1) gives it the level that fits the page outline, and the heading of the next steps is one level below it.
- 1.4.1 Use of color: the title and the success icon state the result in addition to the color.
- 1.4.3 Contrast (minimum): the panel text on the success surface meets 4.5:1 in both themes.
- 2.4.2 Page titled: the title states the result.
- 4.1.3 Status messages: the page is a new page, so the title and the `h1` announce the result.
- ARIA pattern: None.

## Related items

- `check-your-answers`: the page before submit.
- `multi-step-form`: the form that leads here.
- `form-page`: the layout of the form pages.
- `ordered-list`, `callout`, `link`: the parts.
- `sign-in-page`: the signed-out page.
