## When to use

- Show how things are joined: a network, a system, a process, an organization, a relation between companies.
- Show who does what in a process, with `lanes`.

## When not to use

- The messages between systems in the order of time: use `sequence-diagram`.
- Steps in one row with no choice between them: use `process-list` or `stepper`.
- Amounts that flow from one thing to another: use `sankey-diagram`.
- A list that opens and closes: use `tree-view`.

## Content rules

1. Write the nodes in the order in which they are read. The canvas places a node after the one that leads to it.
2. The label says the main point in one sentence: "The office reaches the service network over a VPN with two tunnels".
3. Show at most about 20 nodes. Split a larger diagram, or leave out what its label does not need.
4. An organization runs down. A system and a process run across.
5. For a process with one main path, set `align="start"` and write the main path first.
6. With `lanes` every node lies in a group. Lanes are in the order in which the work first passes them.
7. A diagram with more than one kind of shape, line or color has a `legend` with the symbols of the diagram.

### The data

`data` is one object, which a server can send as JSON. `sequence-diagram` takes the same format.

| Field   | What it holds                                                                                                                                                                                                                   |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `nodes` | The things. Each has a `label`, and an `id` when a link leads to it. The other fields are the settings of `diagram-node`: `detail`, `shape`, `icon`, `src`, `color`, `emphasis`, `status`, `statusText`, `badge` and `retired`. |
| `links` | The lines, each with `from` and `to`, the ids of two nodes. The other fields are the settings of `connector`: `label`, `step`, `line`, `arrows`, `state`, `color`, `fromSide` and `toSide`.                                     |

- A node with `nodes` of its own is a group. It takes `label`, `detail`, `border` and `color`, and a link can lead to it.
- `row` and `column` put a node at a place of your own, counted from 1.
- An element in the canvas with `slot="orders"` shows in the place of the node with the id `orders`, such as a card with a button.
- A mistake in the data, such as a link to an id that no node has, is an error in the console that names the node or the link.

## Accessibility

- 1.1.1 Non-text content: the nodes are text, and each link is one sentence, such as "Shop to Orders". The label sums the diagram up.
- 1.3.2 Meaningful sequence: a screen reader reads the nodes in their order in the data, not by its place in the drawing.
- 1.4.10 Reflow: a diagram needs two dimensions, so it scrolls sideways in its own area and the page does not.
- 2.1.1 Keyboard: the area takes the focus when it scrolls, so the arrow keys move it.
- ARIA pattern: none.

## Related items

- `diagram-node`, `diagram-group`, `connector`: what a canvas draws, with every setting.
- `legend`: explains the shapes, the lines and the colors.
- `drawing-title-block`: the project, the status and the date of a drawing.
