## When to use

- A form needs a mailing, billing, or physical address in the United States, such as a shopper mailing address or the site address of an account.
- A form needs a home address to decide which service applies.

## When not to use

- A form that collects an address outside the United States: this version does not cover international addresses.
- A form that only needs a city, or ZIP code: ask for that one field.
- A form that must find the closest store: use a search field and a list of results.
- A lookup that completes an address as the user types: the first release has no address lookup.

## Content rules

1. Labels are "Street address", "Apartment, suite, or unit", "City", "State", and "ZIP code". The element fixes them. The legend is the one text a page sets, with the `legend` attribute.
2. The optional field is marked with "(optional)" in its label. Required fields carry no marker.
3. Error messages: "Enter a street address", "Enter a city", "Enter a ZIP code", "Enter a ZIP code with 5 digits, such as 80203".
4. Hints are not used on the fields. The legend names the kind of address.
5. A read-only address shows the street and unit on the first line and the city, state, and ZIP code on the second line, as the Postal Service prints them: "100 Example Street, Suite 400" then "New York, NY 10001".

6. City, state, and ZIP code share a line where there is room. `columns` and `field-columns` change that, as in `form-layout`; with `columns="1"` every field has its own line.

## Accessibility

- 1.3.1 Info and relationships: the fields are in a `fieldset` with a `legend`. The element draws no heading, so the page picks the heading above it.
- 1.3.5 Identify input purpose: each field has the `autocomplete` token for its purpose.
- 3.3.2 Labels or instructions: each field has a visible label above it.
- 3.3.7 Redundant entry: a form that already holds the address offers it again by selecting it, and does not ask the user to type it again.
- 2.5.8 Target size: the controls are at least 44 px high on `narrow`.
- ARIA pattern: None.

## Related items

- `text-input`, `select`, `form-field`: the fields.
- `form-layout`: columns for the fields of any other form.
- `check-your-answers`: shows the address as one value.
- `key-value-list`: the read-only form.
