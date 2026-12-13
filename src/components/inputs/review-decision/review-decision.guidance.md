## When to use

- A reviewer decides on a request that a requester submitted, such as a service project request, an exception to a policy, or a budget increase.
- A person overrides an automated result and must record why, such as accepting a finding as a risk until a stated date.
- The decision must be recorded with the reviewer's name, the choice, and the reason.

## When not to use

- The user confirms an action they started themselves: use `destructive-confirmation`.
- The page shows the status of a request to the requester: use `approval-flow`.
- The choice has no consequence for anyone else, such as a preference: use `radio-group` in a normal form.

## Content rules

1. The option labels are exactly "Approve", "Return for changes", and "Reject". Each has a hint that says what happens next: "The project is created within 2 business days.", "The requester edits the request and submits it again.", "The request is closed."
2. The reason label names its audience: "Reason for the requester". The hint for a required reason says what to write: "Say what must change."
3. The error for a missing reason names the decision: "Enter a reason for returning the request" and "Enter a reason for rejecting the request".
4. The submit label names the decision: "Approve request", "Return to requester", "Reject request". It is never "Submit" or "Save" once a decision is chosen.
5. An evidence result is a word with a pill: Passed, Needs attention, Failed, Attached, Missing. Color is never the only signal.
6. The result message states the decision, the request number, and what happens next: "Request REQ-2026-0412 is approved. Dana Ortiz receives an email."
7. The expiry date is typed as year-month-day in the format "2026-12-31", and the hint says so.
8. A date in a sentence is the month name, the day, and the year: "October 29, 2026".
9. The three headings, the result heading, and the result sentence are attributes. The summary, the decision form, and the result actions are content between the tags, because they are other components.

## Accessibility

- 1.3.1 Info and relationships: the options are a `fieldset` with a `legend` ("Decision"). The evidence is a list or a table with headers. The summary, evidence, decision, and result headings are real headings. The `heading-level` attribute (1 to 6, default 2) gives them the level that fits the page outline.
- 3.3.1 Error identification and 3.3.3 Error suggestion: the error names the field and says what to enter.
- 3.3.4 Error prevention (legal, financial, data): Reject asks for confirmation, and the reviewer sees the reason before it is final.
- 4.1.3 Status messages: the error summary takes focus. The result heading takes focus after a recorded decision, and a toast repeats it.
- 2.5.8 Target size: each option row is at least 44 by 44 CSS pixels at `narrow`.
- 1.4.1 Use of color: the Reject button has a text label, and evidence results have words.
- ARIA pattern: radio group (APG).

## Related items

- `approval-flow`: shows the requester the result of this decision.
- `radio-group`, `textarea`, `text-input`, `error-summary`, `form-field`: the controls.
- `confirmation-dialog`, `toast`: the Reject confirmation and the confirmation message.
- `key-value-list`, `status-pill`: the summary and the evidence results.
