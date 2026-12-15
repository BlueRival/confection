## When to use

- A screen with 3 to 8 groups of settings for 1 subject, such as a project, an account, or a user profile.
- Settings that change how a service behaves for a long time and are not changed on every visit.
- A screen where some settings take effect at once and others are saved together.

## When not to use

- A setting that the reader changes as part of a task: put it in that task's screen.
- A form that creates something, such as a project request: use `multi-step-form`.
- Fewer than 3 settings: show them inside the screen they affect.

## Content rules

1. Group names are nouns, in sentence case: "Notifications", "Budget alerts".
2. A switch label states what turns on: "Email me when a budget threshold is reached". The hint says when and where.
3. The Save button names the section: "Save budget alerts". The same words appear in the saved status.
4. The saved status says what was saved, in 1 sentence, with no exclamation mark.
5. An action in the irreversible actions section names the subject and the result: "Delete project". The dialog states the consequence with figures: "The project and its 14 Cloud Run services are deleted."
6. Never use "Apply" for a button that saves, and never use "OK".

## Accessibility

- 1.3.1 Info and relationships: each section is labelled by its heading, and the heading order is `h1`, then `h2` for each section.
- 3.3.1 Error identification: an invalid field shows its message in text under the field and is marked invalid.
- 3.3.2 Labels or instructions: every field has a visible label above it, and hints sit under the label.
- 3.3.4 Error prevention: delete and archive actions use a confirmation dialog, and delete requires typing the name.
- 4.1.3 Status messages: saved and unsaved status lines use `role="status"`.
- 1.3.1 Info and relationships: each section heading is a heading at the level of its `heading-level`. The heading of a section takes focus when the navigation chooses the section.
- 2.4.11 Focus not obscured: jumping to a section sets a scroll margin equal to the header height.
- 1.4.10 Reflow: 1 column at 320 CSS pixels.
- ARIA pattern: Disclosure Navigation for the narrow group navigation. Switch for the instant settings.

## Related items

- `app-shell`: the frame around the screen.
- `side-navigation`, `switch`, `form-field`, `text-input`, `select`, `checkbox`, `button`: the parts.
- `confirmation-dialog`: the actions in the irreversible actions section.
