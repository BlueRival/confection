## When to use

- Mark a page, a report, or an export that holds data classified Confidential or Restricted under the company data classification.
- Repeat the level at the top of a document, so a reader who prints or forwards it still sees the level.

## When not to use

- Content with no classification above the level the account publishes: show no label.
- The legal limits and the handling rules of PCI, PII, or HIPAA data: use `callout` with the type `restricted`, which can contain this label.
- A page the user may not open: use `callout` with the type `restricted`.
- A warning about an outage or a deadline: use `alert-banner`.

## Content rules

1. The level is "Confidential" or "Restricted", spelled as the company data classification spells it.
2. The note is one sentence of at most 12 words that says what the reader must do: "Share only with Harbor Supply Company staff."
3. Never include a sample of the data in the label.
4. Put the label before the content it classifies, and repeat it in the document footer.

## Accessibility

- 1.4.1 Use of color: the word and the lock icon carry the meaning, and the 2 levels also differ in fill.
- 1.4.3 Contrast (minimum): each text and surface pair meets 4.5:1 in both modes.
- 1.3.1 Info and relationships: the label is text that comes before the content it classifies in the source order.
- 1.1.1 Non-text content: the icon is decoration and is hidden from assistive technology.
- ARIA pattern: none. The label is static text and has no live region.

## Related items

- `callout`: its type `restricted` states the legal limits and the handling rules.
- `running-header-and-footer`: carries the classification on every page of a document.
- `tag`: a category label.
- `alert-banner`: a warning about an event.
