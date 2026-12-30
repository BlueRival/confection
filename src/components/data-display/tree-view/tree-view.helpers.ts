import type { TreeEntry, TreeInfo, TreeNode } from './tree-view.types';

interface Pending {
  list: readonly TreeNode[];
  parent: TreeNode | null;
  level: number;
}

// Every node by id, with its parent, level, and siblings. The nodes are listed from the top down with a stack.
export function indexNodes(nodes: readonly TreeNode[]): Map<string, TreeInfo> {
  const map = new Map<string, TreeInfo>();
  const stack: Pending[] = [{ list: nodes, parent: null, level: 1 }];
  for (let next = stack.pop(); next; next = stack.pop()) {
    const { list, parent, level } = next;
    list.forEach((node, i) => {
      map.set(node.id, { node, parent, level, position: i + 1, siblings: list });
      if (node.children?.length) {
        stack.push({ list: node.children, parent: node, level: level + 1 });
      }
    });
  }
  return map;
}

/** The texts that a node shows in columns at the end of its row. */
export const columnsOf = ({ detail }: TreeNode): readonly string[] => (typeof detail === 'string' ? [] : (detail ?? []));

// The nodes that show now, in order: a node shows when every parent is expanded.
export function visibleNodes(nodes: readonly TreeNode[], expanded: readonly string[]): TreeNode[] {
  const out: TreeNode[] = [];
  const stack: TreeNode[] = [...nodes].toReversed();
  for (let node = stack.pop(); node; node = stack.pop()) {
    out.push(node);
    if (node.children?.length && expanded.includes(node.id)) {
      stack.push(...[...node.children].toReversed());
    }
  }
  return out;
}

// The rows of the nodes that show, made from the leaves up: the nodes are listed from the top down with a stack, then
// each row is made after the rows of its own children, which it holds in its group.
export function buildRows<Row>(nodes: readonly TreeNode[], expanded: readonly string[], makeRow: (entry: TreeEntry<Row>) => Row): Row[] {
  const entries: TreeEntry<Row>[] = [];
  const stack: TreeEntry<Row>[] = [];
  const push = (list: readonly TreeNode[], depth: number, parent: TreeEntry<Row> | null): void => {
    const pending: TreeEntry<Row>[] = [];
    list.forEach((node, i) => {
      pending.push({ node, level: depth, i, size: list.length, parent, rendered: [] });
    });
    stack.push(...pending.toReversed());
  };
  push(nodes, 1, null);
  for (let entry = stack.pop(); entry; entry = stack.pop()) {
    entries.push(entry);
    if (entry.node.children?.length && expanded.includes(entry.node.id)) {
      push(entry.node.children, entry.level + 1, entry);
    }
  }
  const top: Row[] = [];
  [...entries].toReversed().forEach((entry) => {
    (entry.parent ? entry.parent.rendered : top)[entry.i] = makeRow(entry);
  });
  return top;
}
