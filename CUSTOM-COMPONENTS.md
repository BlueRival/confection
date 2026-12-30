# Components of your own

An application repeats things that no library has, such as its contact form. Copied from page to page, each change has to be made on every page. Put the
form in a folder instead: `confection build` makes it a component of your library, in the colors and fonts of your brand. It has the same tag and the same
events in plain HTML and in every framework, and a page in the component library.

## The folder

```
components/
  contact-us/
    component.json   its settings, state, slots, events and samples
    template.html    what it draws
    handlers.js      what it does, if it does more than draw (or handlers.ts)
    styles.css       its own layout, if it needs any
    guidance.md      when to use it, if you want to say so
```

Add the key `components` to your `brand.json`. Each path starts at the folder of `brand.json` and names the folder that holds `contact-us/`, not `contact-us/`
itself.

```json
{ "components": ["./components"] }
```

The name of the component folder is the name of the tag, after the prefix of the config: `contact-us/` is `<cf-contact-us heading="Ask Acme">`. No two components have the same name, and
none has the name of a component of the library.

## component.json

```json
{
  "description": "A form for a question to the company.",
  "settings": {
    "heading": { "type": "text", "default": "Contact us", "description": "The words above the form." },
    "topics": { "type": "list", "default": [], "description": "What a question can be about, each `{ value, label }`." }
  },
  "state": { "sent": false },
  "slots": { "": "Words above the fields.", "thanks": "What stands in place of the form after it is sent." },
  "events": { "send": "When the visitor sends the form. The detail holds the answers by name." },
  "stopsEvents": true,
  "samples": [
    {
      "name": "With topics",
      "settings": { "topics": [{ "value": "sales", "label": "Sales" }] },
      "html": "<p>We answer in a day.</p><p slot=\"thanks\">Thank you.</p>"
    }
  ]
}
```

| Key           | What it holds                                                                                                                                                                                                                             |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `description` | What the component is. The component library shows it.                                                                                                                                                                                    |
| `settings`    | What a page can set. Each has a `type`, a `description` and, if you like, a `default`. The types are `text`, `number`, `true-false`, `list`, `data` and `choices`. A setting of the type `choices` lists its values in the key `choices`. |
| `state`       | What only the component knows, each with the value it starts with.                                                                                                                                                                        |
| `slots`       | Where a page can put content of its own. The slot `""` is `<slot></slot>` in the template and takes what has no slot name. What has `slot="thanks"` goes to `<slot name="thanks"></slot>`.                                                |
| `events`      | What the component tells the page. `send` is heard as `cf-send`.                                                                                                                                                                          |
| `stopsEvents` | With `true`, the page hears only the events of this component. The template still hears the events of its parts.                                                                                                                          |
| `samples`     | At least one use of it, for the component library: a `name`, the values of its `settings`, and the `html` between its tags.                                                                                                               |

A component needs `component.json` and `template.html`. In `component.json`, only `description` and `samples` are required.

The page listens on the element:

```js
document.querySelector('cf-contact-us').addEventListener('cf-send', (event) => console.log(event.detail.email));
```

## template.html

HTML with the tags and classes of the library and with other components of yours. Four things are added:

| Written                                     | What it does                                                                                                                                                                                                                            |
| ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `{heading}`                                 | Puts a setting or a state in a text or an attribute. With `options="{topics}"` the part receives the value itself, so a list stays a list.                                                                                              |
| `if="sent"`, `if="!sent"`                   | Draws the element only when `sent` is true, or only when it is false. `if="topics.length"` draws it when the list has entries.                                                                                                          |
| `each="topic in topics"`                    | Draws the element once for each entry, with `{topic.label}` for its parts. A slot can repeat too: `<slot each="topic in topics" name="{topic.value}"></slot>`.                                                                          |
| `on-cf-click="choose"`, `on-click="choose"` | Calls the handler `choose` on the event of a component, or on an event of the browser. Without such a handler, the component sends its event `choose`. Its detail is the entry of `each`, or outside an `each` the detail of the event. |

```html
<div class="cf-stack">
  <h2 class="cf-section-heading">{heading}</h2>
  <slot name="thanks" if="sent"></slot>
  <cf-form if="!sent" on-cf-submit="send">
    <form novalidate class="cf-stack">
      <slot></slot>
      <cf-text-input name="email" label="Email address" type="email" required></cf-text-input>
      <cf-radio-group if="topics.length" name="topic" label="Topic" options="{topics}"></cf-radio-group>
      <cf-textarea name="question" label="Question" required></cf-textarea>
      <cf-button type="submit">Send</cf-button>
    </form>
  </cf-form>
</div>
```

## handlers.js

Each exported function is a handler, under the name that the template uses. It receives one object with the parts below. The file may import other files and the packages of your application.

```js
export function send({ event, values, send: tell }) {
  event.preventDefault();
  tell('send', event.detail.answers);
  values.sent = true;
}
```

| It receives | What it is                                                                                                                                 |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `event`     | The event of the element in the template. That of `cf-form` holds the answers in `event.detail.answers`.                                   |
| `item`      | The entry of the `each` around the element.                                                                                                |
| `values`    | The settings and the state, such as `values.heading` and `values.sent`. A new value draws the component again.                             |
| `send`      | A function that sends an event of the component: `send('send', detail)`. The example calls it `tell`, because its handler is named `send`. |
| `find`      | A function that returns the first element of the template for a selector: `find('[name=email]')`.                                          |
| `host`      | The element of the component on the page.                                                                                                  |

A handler named `loaded` runs when the component is first drawn, and one named `removed` when it leaves the page.

## styles.css

It holds the layout of the component. Colors, fonts, corners and the thickness of lines come from the CSS variables of the library, called tokens, such as
`color: var(--cf-color-text)`, so the component changes with the brand.

## guidance.md

The notes for the page of the component in the component library. It has these sections: `## When to use`, `## When not to use`, `## Content rules`, `## Accessibility` and `## Related items`.

## What the build checks

When a check fails, `confection build` lists every problem of every component at once, with its file and line, and keeps the library of the last build:

- a name that repeats, or that the library has;
- a tag, class, setting, slot, event or handler that does not exist;
- an element that is not closed;
- a color, font, corner or line in `styles.css` that is not a token, or a token that does not exist.
