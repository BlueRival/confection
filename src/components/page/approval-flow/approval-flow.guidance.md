## When to use

- A person submits a request that someone else must approve, such as a service project request that the Example Company support team approves.
- The requester needs to see where the request stands without asking anyone.
- A reviewer needs to see how long a request has waited and what happens after a decision.

## When not to use

- The user is completing their own multi-step form: use `multi-step-form`.
- The user completes a list of independent tasks before one submission: use `task-list`.
- A reviewer records a decision: use `review-decision` for the decision panel. The approval flow shows the result.
- A system process runs without a person deciding: show a `status-pill` and a timestamp, not a flow.

## Content rules

1. The status pill uses the state name exactly: Draft, Submitted, In review, Approved, Returned, Rejected. No synonyms.
2. `next` names a person or a team, never "the system" or "someone": "Marcus Bell, Example Company support team, reviews this request."
3. `next` states a date as "By Tuesday, November 3, 2026". A Rejected request states "No further action" instead of a date.
4. The date is the service commitment for that step. State the commitment in the page text: "The Example Company support team decides within 2 business days."
5. Each stage detail is a fact with a date or a name: "Submitted October 30, 2026", "Waiting for a reviewer". Never "Pending".
6. The reason for a Returned or Rejected decision appears in the activity list, in the reviewer's words, with the reviewer's name.
7. Action labels name the action: "Submit for approval", "Edit and resubmit", "Withdraw request".
8. Dates have the month spelled out and the year: "November 2, 2026".

## Accessibility

- 1.3.1 Info and relationships: the tracker is an ordered list. The current stage has `aria-current="step"`. Each marker is followed by visually hidden text that gives the stage state ("Completed", "Current", "Not started", "Returned", "Rejected").
- 1.4.1 Use of color: every state has a word in the status pill, a different marker shape, and a stage detail line.
- 1.4.11 Non-text contrast: markers and connector lines have a 3:1 contrast ratio against the surface.
- 4.1.3 Status messages: a state change is announced through a polite status region. A toast alone is not enough.
- 2.4.6 Headings and labels: the request title is a heading, and `activity` has its own heading.
- 1.3.1 Info and relationships: the activity heading is a real heading. The `heading-level` setting (1 to 6, default 2) gives it the level that fits the page outline.
- ARIA pattern: None.

## Related items

- `review-decision`: the reviewer's panel that produces the decision.
- `task-list`: the component for work the user completes before submitting.
- `status-pill`: the state label in the header.
- `toast`, `confirmation-dialog`: submit feedback and withdraw confirmation.
- `breadcrumb`, `key-value-list`: request page navigation and request details.
