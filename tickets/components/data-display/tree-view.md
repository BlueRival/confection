# tree-view

- Kind: component of the group data-display
- Element: `src/components/data-display/tree-view`
- Spec file: `src/components/data-display/tree-view/tree-view.spec.ts`
- Run: `npm run test:elements -- src/components/data-display/tree-view/tree-view.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-tree-view`
- [x] Renders `bx-tree-view` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-tree-view`: settings

- [ ] `expanded` (`string[]`, default `[...DEFAULTS.expanded]`): what it changes
- [x] `label` (`string`, default `'Hierarchy'`): what it changes; the attribute `label`
- [ ] `nodes` (`TreeNode[]`, default `[...DEFAULTS.nodes]`): what it changes
- [x] `selected` (`string`, default `''`): what it changes; the attribute `selected`, which the component writes back

### `bx-tree-view`: events

- [ ] `bx-select` (detail `{ id: string; node: TreeNode; }`): The user selected a node. `detail.id` is its id and `detail.node` is the node.
- [ ] `bx-toggle` (detail `{ id: string; expanded: boolean; }`): The user expanded or collapsed a branch. `detail.id` is its id and `detail.expanded` is the new state.

### `bx-tree-view`: parts

- [x] part `detail`: The secondary text of a node.
- [x] part `group`: The list of children of a branch.
- [x] part `icon`: The icon of a node.
- [x] part `item`: One node row.
- [x] part `label`: The name of a node.
- [x] part `toggle`: The chevron of a branch.
- [x] part `tree`: The root list.

### `bx-tree-view`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-tree-view__toggle--open`
- [x] the classes of its parts: `__detail`, `__group`, `__icon`, `__label`, `__node`, `__row`, `__text`, `__toggle`, `__toggle--open`, `__toggle-space`
- [ ] the states it styles by attribute: `aria-level`, `aria-selected`
