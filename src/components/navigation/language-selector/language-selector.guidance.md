## When to use

- A service has pages in more than 1 language, such as English and Spanish, and a person may need to switch at any point.
- The service is for customers in many countries, and the first screen must let a person read it in their language.

## When not to use

- The service has 1 language: show nothing.
- Only a few pages have a translation: link to the translated page from the English page, with the language name as the link.
- The choice is a regional format or a time zone, not a language: use `select`.

## Content rules

1. List each language by its own name: "English", "Espanol". Do not translate the names and do not use flags or country names.
2. Write the name of each language in that language, in its own script where the product supports that script.
3. The label is "Language". When the page is in another language, the label is in that language.
4. List the languages in the same order on every page. English is first.

## Accessibility

- 3.1.1 Language of page: the element sets `lang` on the `html` element.
- 3.1.2 Language of parts: each option sets `lang` for its name.
- 1.4.3 Contrast (minimum): text meets 4.5:1 in every state in both modes.
- 2.4.7 Focus visible: the focus ring meets 3:1.
- 2.5.8 Target size (minimum): the select is at least 40 px tall.
- 3.2.2 On input: choosing a language changes the page language and nothing else.
- 3.2.6 Consistent help: the selector sits in the same place on every page.
- 4.1.2 Name, role, value: a native select with a label.
- ARIA pattern: None.

## Related items

- `select`: the native control it is built from.
- `app-header`, `app-footer`: where it sits.
- `link`: the translated page link in static pages.
