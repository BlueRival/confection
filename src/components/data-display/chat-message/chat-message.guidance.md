## When to use

- One message in a `chat`: put one for each message between the tags of the chat, oldest first.

## When not to use

- A quote from somebody in a text: use `block-quote`.
- An event that has a time but no author: use `timeline`.
- Outside of a `chat`. A new message is then not read by a screen reader.

## Content rules

1. Set `author` to the name that the reader knows, and to the same name in each message of that person.
2. Set `own` on the messages of the user who is reading.
3. Set `state` to sending until the server has the message, and then to sent. Set it to failed when it did not arrive.
4. For a message that is still being written, set `state` to writing. Add its text as it arrives, and set sent at the end.
5. Leave `continued` alone. The chat sets it.

## Accessibility

- 1.1.1 Non-text content: the picture of the person is decorative, because the name is beside it.
- 1.3.1 Info and relationships: the message is an `article` named by its author and time, also where they are not shown.
- 1.4.1 Use of color: a message that was not sent says so in words and with an icon.
- 1.4.10 Reflow: long words wrap, and pictures get smaller.
- 2.2.2 Pause, stop, hide: the dots do not move for a user who asks for less motion.
- 4.1.2 Name, role, value: a message that is being written is marked as busy.
- ARIA pattern: none.

## Related items

- `chat`: holds the messages, and stays at the newest one.
- `avatar`: the picture of the person.
- `code-block`: code in a message.
