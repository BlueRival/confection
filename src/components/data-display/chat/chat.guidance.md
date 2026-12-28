## When to use

- A conversation in which people write to each other in turn: with a customer, in a team, or with an assistant.
- An answer that arrives bit by bit: the chat stays at its end as it grows.

## When not to use

- Notes on a record that nobody answers: use `timeline`.
- A list of conversations to choose from: use `list-and-detail`, with the chat in the detail.
- News that comes from the application and not from a person: use `toast` or `alert-banner`.

## Content rules

1. Put the oldest message first.
2. Give each person the same `author` in all of their messages. The name and the picture show once for messages that follow each other.
3. Say when an answer was written by software, in the name: "Assistant".
4. Show the time as the reader knows it: "9:42 AM". Between two days, put a `divider` with the date.
5. Give the chat a height, so that it scrolls and the field for a new message below it stays in sight.
6. Keep the text of a message that was not sent, and send it again on `cf-retry`.

## Accessibility

- 1.3.1 Info and relationships: each message is an `article` named by its author and time, also where the name is not shown.
- 1.4.1 Use of color: the user's own messages are on the other side, and one that failed says so in words.
- 1.4.10 Reflow: long words wrap, and pictures get smaller. Code scrolls inside its message.
- 2.1.1 Keyboard: the list takes the focus, and the arrow keys scroll it.
- 2.2.2 Pause, stop, hide: the dots of a message that is being written do not move for a user who asks for less motion. Take the message away when nobody writes any more.
- 4.1.3 Status messages: the list is a `log`, so a new message is read once, without taking the focus. A message that is being written is marked as busy, so that its parts are not read one by one.
- ARIA pattern: none. The role is `log`.

## Related items

- `chat-message`: one message.
- `textarea`: the field for a new message, with a `button` that sends it.
- `avatar`: the picture of a person.
- `timeline`: events in the order they happened.
- `divider`: the date between two days.
