## When to use

- The first page of a report, assessment, plan, or study of 3 pages or more, such as the quarterly service cost report to account CTOs.
- The first page of a security findings report that an account director signs or files.
- The first page of a document that is filed, versioned, or sent outside the team.

## When not to use

- A document of 1 or 2 pages: use `one-pager`, `memo-document`, or `letter-document`.
- A numbered policy with an owner: use `policy-document`, which has its own title block.
- The first page of a newsletter: use a masthead over `text-columns`.
- An internal note: use `memo-document`.

## Content rules

1. The `eyebrow` is the full account name, never an abbreviation: "Example Company".
2. The `title` names the document: "Quarterly service cost report". It has at most 12 words.
3. The `subtitle` states the scope in one sentence: "Spend by account and project for July 1 to September 30, 2026, with a recommendation on committed use discounts."
4. The Date fact is the publication date in prose: "October 9, 2026".
5. The Version fact is a number with a status when the document is not final: "1.0" or "0.3 draft".
6. The Classification fact is one of the company's classification words: "Public", "Internal", "Confidential", or "Restricted", the same words `confidential-label` uses.
7. The Prepared by fact names the team: "Example Company support team".
8. The cover has no tagline, no slogan, no photograph, and no illustration.
9. The cover has one logo and one brand band.

## Accessibility

- 1.1.1 Non-text content: the logo has the alt text "Example Company" or the account name. The band is decorative and has no alt text.
- 1.3.1 Info and relationships: the title is the document's level 1 heading. The eyebrow, subtitle, and facts are text.
- 1.4.3 Contrast (minimum): text meets 4.5:1 in both variants. White on `color.background.brand` is above 4.5:1.
- 1.4.1 Use of color: no information depends on the band colors.
- 2.4.2 Page titled: the document title property equals the cover title.
- 3.1.1 Language of page: the document language is `en-US`.
- ARIA pattern: None.

## Related items

- `document-title-block`: the title, subtitle, and facts.
- `divider`: its brand look is the band.
- `document-page`, `table-of-contents`: the pages after the cover.
- `executive-summary`: the usual page 2 or page 3.
- `site-identifier`: the text identifier when no lockup is supplied.
