## When to use

- Show who belongs to a project, a team, or a conversation, where a full list of names has no room.
- Show the reviewers or the owners of an item in a card or a row of a table.

## When not to use

- One person: use `avatar`.
- The reader needs every name: use a list of names, each with a `decorative` avatar.
- The number of people is all that matters: write the number.

## Content rules

1. Set `label` to what the people have in common: "Members of the project".
2. Put the people who matter most first. The ones after `max` are only counted.
3. Give every person a `name`, also one with a photo.
4. Show 3 to 5 people. Link to the full list near the group when people are left out.

## Accessibility

- 1.1.1 Non-text content: each circle carries the name of the person.
- 1.3.1 Info and relationships: the group is a list with a name, and the count of the people not shown is its last item.
- 1.4.3 Contrast (minimum): the initials and the count meet 4.5:1 on their circles in both modes.
- ARIA pattern: none.

## Related items

- `avatar`: one person.
- `count-pill`: a number beside a heading or a tab.
