## When to use

- Explain an interaction between systems, such as how a customer signs in to the service console through the Example Company login.
- Review an API call sequence before building it.

## When not to use

- Steps performed by people with decisions: use `process-flow-canvas`.
- Systems and their static connections: use `architecture-sheet`.
- Handoffs between teams: use `swimlane-canvas`.

## Content rules

1. Example title: "company employee sign-in to the Google Cloud console".
2. Example participants: "company employee", "Web browser", "PingFederate", "Workforce Identity Federation", "Google Cloud console".
3. Example messages: 1 "Open login.example.com" (employee to browser); 2 "Redirect to sign in" (browser to PingFederate); 3 "Returns a signed assertion" (PingFederate to browser); 4 "Present the assertion" (browser to Workforce Identity Federation); 5 "Returns a short-lived token" (federation to browser); 6 "Open the console with the token" (browser to console).
4. A reply label starts with "Returns".

## Accessibility

- 1.1.1 Non-text content: the diagram has a text description that states what it shows, in the order of the steps. In an `svg` it is the `title` and the `desc`.
- 1.4.1 Use of color: connector kinds differ by dash and label, and node kinds differ by shape and label. A status on a node has an icon and a word.
- 1.4.3 Contrast (minimum): text is 4.5:1 or more against its fill.
- 1.4.11 Non-text contrast: lines and shape borders are 3:1 or more against the sheet.
- 1.3.2 Meaningful sequence: the reading order of the text description is the messages from 1 to the last.
- 1.3.1 Info and relationships: the text description is a numbered list of messages in the form "<n>. <sender> to <receiver>: <label>".
- ARIA pattern: none. An `svg` diagram has `role="img"` with a title and description when it has no interactive parts.

## Related items

- `data-flow-connector`, `event-connector`: the message kinds.
- `architecture-sheet`: the static view of the same systems.
