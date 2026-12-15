## When to use

- A letter from an account leader to a person or an organization, such as a notice that a service project is approved.
- Correspondence that is mailed in a window envelope or sent as a signed PDF.
- A formal reply that needs a signature and a date.

## When not to use

- An internal note between staff: use `memo-document`.
- A report of 3 pages or more: use `cover-page`, then `report-section` on `document-page` sheets.
- A one-page summary for many readers: use `one-pager`.
- A message sent by email: write an email, not a document.
- A numbered rule: use `policy-document`.

## Content rules

1. The `date` reads "November 2, 2026".
2. The `address block` has at most 4 lines: name and title, organization, street address, city and ZIP. Use the two-letter state code: "New York, NY 10001".
3. The `subject line` reads "Re: Approval of service project storefront-portal-prod". It names the subject in at most 12 words.
4. The `salutation` uses the recipient's title and last name, followed by a colon: "Dear Ms. Raman:".
5. The first sentence of the body states the purpose: "Example Company approved your request for the service project storefront-portal-prod on November 2, 2026."
6. The body states what happens next, who does it, and by when, before the closing.
7. A paragraph holds one topic and has at most 6 lines. The letter is at most 2 pages.
8. Body text is left-aligned and not hyphenated.
9. The closing is "Sincerely,". The signature block lists the name, the title, and the team, each on its own line.
10. A `notations` line reads "Enclosure: Project approval summary" or "cc: Chief Information Security Officer".
11. The `continuation header` reads "Ms. Priya Raman | November 2, 2026 | Page 2".

## Accessibility

- 1.1.1 Non-text content: the lockup has alt text that states the sender name.
- 1.3.1 Info and relationships: the subject line is the document title. Lists and tables use real structure.
- 1.3.2 Meaningful sequence: the reading order is the sender, date, address, subject, salutation, body, closing, and signature block.
- 1.4.3 Contrast (minimum): all text meets 4.5:1. The sender block in 9.75 pt is gray-on-white at 4.5:1 or more.
- 2.4.2 Page titled: the document title property is the subject line.
- 3.1.1 Language of page: the document language is `en-US`.
- ARIA pattern: None.

## Related items

- `memo-document`: for internal notes.
- `letterhead`: the logo and the sender block of the first page.
- `running-header-and-footer`, `page-number`: the continuation header.
- `report-section`: the sections of a longer document.
