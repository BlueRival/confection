## When to use

- An application has more commands and pages than its menus show at once, and people use it every day.
- People who know the name of a command want to run it without taking their hands off the keyboard.

## When not to use

- People look for content, such as a document or a customer: use `global-search`.
- The commands fit in a few menus: use `menubar` or `dropdown-menu`.
- It would be the only way to reach a command. Every command also has a place on a page or in a menu.

## Content rules

1. Show a button that opens the palette, with the hotkey in its label: "Search commands (Ctrl+K)". Nobody finds a hotkey that is not written down.
2. Name a command with a verb and a thing: "New invoice". Name a page with the word its heading has: "Invoices".
3. Use 2 to 5 groups, named for what the commands do: "Create", "Go to". Put the group people use most first.
4. Put other words for the same command in `keywords`: "add bill" for "New invoice".
5. Add a `description` only where two commands could be mixed up. It is one short phrase.
6. Give every command an icon, or none of them, so the names stay in one line.
7. A command that deletes something opens a `confirmation-dialog`.

## Accessibility

- 1.4.10 Reflow: in a narrow window the palette fills the screen.
- 2.1.1 Keyboard: typing filters the commands, Up and Down move through them, Enter runs the active one, and Escape closes the palette.
- 2.1.2 No keyboard trap: Tab moves between the field and the close button, and Escape or the close button leaves the palette.
- 2.1.4 Character key shortcuts: the hotkey always needs Ctrl or Command.
- 2.4.3 Focus order: focus moves into the field when the palette opens and returns to where it was when the palette closes.
- 2.4.7 Focus visible: the line under the field takes the focus color, and the active command has a bar at its edge and a background.
- 4.1.2 Name, role, value: the field has `role="combobox"` and names the active command with `aria-activedescendant`. The commands are options of a listbox.
- 4.1.3 Status messages: the number of commands found is announced.
- ARIA pattern: Combobox and Dialog (Modal) (WAI-ARIA Authoring Practices).

## Related items

- `global-search`: finds content, from the page header.
- `menubar`: the same commands, in menus that stay on the screen.
- `modal-dialog`: a window with other content.
- `confirmation-dialog`: confirms a command that cannot be undone.
