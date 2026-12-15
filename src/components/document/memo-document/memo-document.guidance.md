## When to use

- An announcement to staff or to account IT leaders, such as the memo that announces the Example Company Services portal.
- A request or a decision note inside the company that a reader answers by a date.
- A record of a decision that is filed.

## When not to use

- A document of 3 pages or more: use `cover-page`, then `report-section` on `document-page` sheets.
- Correspondence to a person outside the company, or one that needs a signature: use `letter-document`.
- A page for many readers who need the facts at a glance: use `one-pager`.
- A message sent by email: write an email, not a document.
- A numbered rule with an owner and a review date: use `policy-document`.

## Content rules

1. To names a group or a role: "Account chief technology officers and IT directors".
2. From names a team or an account: "Example Company support team".
3. Date reads "November 2, 2026".
4. Subject states the message in at most 14 words and has no final period.
5. The `purpose` paragraph is at most 50 words: "The Example Company Services portal opens to all accounts on November 16, 2026. Accounts request service projects, track approvals, and see monthly cost there. Each account names 2 portal administrators by November 13, 2026."
6. The `callout` title states the action and the date: "Name 2 portal administrators by November 13, 2026".
7. Level 2 headings name the content: "What changes", "What you need to do", "Support".
8. Steps are a numbered list of at most 5 steps. Each step names the exact page, button, or form.
9. The support section gives a shared mailbox and the hours: "support@example.com, weekdays 8:00 to 17:00 UTC".
10. A memo does not use a greeting or a closing.
11. The running header start text is the subject, shortened to 60 characters.

## Accessibility

- 1.1.1 Non-text content: the lockup has alt text that states the sender name.
- 1.3.1 Info and relationships: the Subject value is the level 1 heading. The `memo block` is a description list or a 2-column table whose first column cells are row headers.
- 1.3.2 Meaningful sequence: the reading order is the logo, classification, memo block, purpose, and body.
- 1.4.3 Contrast (minimum): all text meets 4.5:1.
- 2.4.2 Page titled: the document title property equals the Subject.
- 3.1.1 Language of page: the document language is `en-US`.
- ARIA pattern: None.

## Related items

- `letter-document`: for correspondence outside the company.
- `decision-request`: the body of a Decision memo.
- `callout`, `key-value-list`: the parts.
- `running-header-and-footer`, `page-number`: the page furniture.
