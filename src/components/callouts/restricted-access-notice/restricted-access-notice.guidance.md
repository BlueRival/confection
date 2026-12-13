## When to use

- A page, report, or export holds Payment Card Industry (PCI) data, Personally Identifiable Information (PII), or Protected Health Information (HIPAA).
- Law, a contract, or an account policy, limits who may view, copy, or share the content.
- A user who may see the content needs a reminder of the handling rules at the point of use.
- A page lists resources that the user can see exist but may not open, and the user needs to know why and how to ask for access.

## When not to use

- The page explains who can get access: use `access-explainer-page`.
- The content is sensitive but has no legal limit: use `callout`.
- The notice is a warning about an outage or a deadline: use `alert-banner`.

## Content rules

What to say:

1. Name the restriction by its common label and spell it out the first time: "Payment Card Industry (PCI) data".
2. State who may use the content: "Only people with a PCI security awareness training record may use this data."
3. State what the user must do or not do: "Do not copy this data to personal devices. Do not email it."
4. Link to the policy: "Read the PCI security policy". When the user can ask for access, link to the page that explains how: "To ask for access, read who can get access."
5. Use the same wording on every page of the same restriction. The account security officer approves the wording.

Where to put it:

6. At the top of the page, before the content, or above the restricted section.
7. In the header and footer of every document that holds the content.
8. In the dialog that starts an export.

What never to say:

9. Never include a sample of the restricted data in the notice, such as a record count by person, a name, or an identifier.
10. Never say that a specific person, case, or record exists or does not exist. A notice may name a resource that the user can already see in a list, such as a dataset.
11. Never describe penalties as a threat. State the rule and link to the policy.
12. Never say the content is "safe", "secure", or "compliant". The notice states handling rules, not assurances.
13. Never use fear language, humor, or exclamation marks.

## Accessibility

- 1.4.1 Use of color: the lock icon and the label identify the notice. Color is not the only cue.
- 1.3.1 Info and relationships: the notice is a `section` labelled by its label, and appears before the content in reading order.
- 3.3.2 Labels or instructions: the acknowledgment checkbox has a visible label.
- 1.4.3 Contrast (minimum): the text meets 4.5:1 in both modes.
- ARIA pattern: None.

## Related items

- `access-explainer-page`: explains who can get access and how.
- `callout`: the element that carries the notice on a page.
- `running-header-and-footer`: carries the label in a document.
- `checkbox`: the export acknowledgment.
