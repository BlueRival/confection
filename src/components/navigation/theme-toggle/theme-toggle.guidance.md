## When to use

- An application supports the light and dark themes of the design system and lets each person choose, such as in the settings screen or the app header.
- A person with a dark device setting needs to override it for one application.

## When not to use

- An on and off setting that is not a theme: use `switch`.
- The application supports only one theme: show nothing.
- The choice is a list of more than 3 values: use `select` or `radio-group`.
- The page is a document that is printed or sent: documents follow the light theme.

## Content rules

1. The legend is "Theme". The options are "Light", "Dark", and "System".
2. Do not name the options with icons alone.
3. The text is sentence case and has no final period.
4. A settings screen adds a hint: "System follows the setting of your device."

## Accessibility

- 1.4.1 Use of color: the selected option has a check icon and a filled background.
- 1.4.3 Contrast (minimum): option text meets 4.5:1 in every state in both themes.
- 1.4.11 Non-text contrast: the group border and the selected fill meet 3:1.
- 2.1.1 Keyboard: the arrow keys and Space work.
- 2.4.7 Focus visible: the focus ring meets 3:1.
- 2.5.8 Target size (minimum): every option is at least 40 px tall.
- 3.2.2 On input: choosing an option changes the theme and nothing else.
- 4.1.2 Name, role, value: the group is a `fieldset` with a legend. Each option is a native radio.
- ARIA pattern: Radio Group (native).

## Related items

- `radio-group`, `switch`: the controls it is built from in behavior.
- `app-header`: the compact form sits in the header.
- `settings-screen`: the default form sits in the appearance section.
