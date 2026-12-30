## When to use

- The data is a hierarchy that people browse by position, such as the folders and files of a drive. It can have any number of levels.
- A person needs to see where an item sits among its parents and siblings.

## When not to use

- The data is a flat list: use a `data-table` or a list.
- The levels are site pages: use `side-navigation`.
- The user picks 1 value from a short list: use `select`.
- The hierarchy is shallow and always fully shown: use nested lists.
- The user checks several nodes to select them: this version has single selection.

## Content rules

1. A label is the name of the node: "Harbor Supply Company", "storefront-prod".
2. The detail beside a label is optional, and it holds any text: a count ("12 files"), a size ("4.2 GB"), a state ("Archived"). Leave it out when the label says enough.
3. A `detail` that is a list of texts shows as columns that line up at every level: `["1.8 MB", "October 3"]`. Give every node the same number of texts, in the same order. In a narrow tree they are a line below the label.
4. A row can hold any component. An element in the tree with `slot="lease"` shows in the row of the node with the id `lease`, in place of its icon and its label. With `slot="lease-end"` it stands at the end of that row, such as a button.
5. Use an icon only when it separates kinds of nodes. Every node of a kind has the same icon.
6. Name the tree by what it holds: "Service resource hierarchy".

## Accessibility

- 1.3.1 Info and relationships: `tree`, `treeitem`, and `group` roles with `aria-level`, `aria-setsize`, and `aria-posinset`.
- 1.4.1 Use of color: the selected item has a bar. The expanded state is shown by the toggle and the children.
- 1.4.3 Contrast (minimum): text meets 4.5:1 in every state in both modes.
- 2.1.1 Keyboard: the arrow keys, Home, End and typed letters move between the rows, and Enter selects one. The Tab key reaches the controls in the rows, and each keeps its own keys.
- 2.4.6 Headings and labels: the content that you put in a row is also what a screen reader reads for it, so it says the name of the node. A button in a row names its node: "Copy the link to Notes.txt".
- 2.4.7 Focus visible: the focus ring meets 3:1.
- 2.5.8 Target size (minimum): every item is at least 40 px tall.
- 4.1.2 Name, role, value: `aria-expanded` on branches and `aria-selected` on the selected item.
- ARIA pattern: Tree View (WAI-ARIA Authoring Practices).

## Related items

- `side-navigation`: nested site navigation.
- `data-table`: flat lists of records.
- `accordion`, `details`: single show and hide.
- `diagram-canvas`: a hierarchy as a diagram.
