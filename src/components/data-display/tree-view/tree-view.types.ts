import type { IconName } from '../../../shared/icon/icon-paths';

// One node of the tree.
export interface TreeNode {
  readonly id: string;
  readonly label: string;
  /** Optional text beside the label, in your own words: a count, a size, a date or a state. A list of texts shows as columns at the end of the row. */
  readonly detail?: string | readonly string[];
  readonly icon?: IconName;
  readonly children?: readonly TreeNode[];
}

// A node with its place in the tree.
export interface TreeInfo {
  readonly node: TreeNode;
  readonly parent: TreeNode | null;
  readonly level: number;
  readonly position: number;
  readonly siblings: readonly TreeNode[];
}

// A node that shows, with the place its row takes in its list. `rendered` collects the rows of its children.
export interface TreeEntry<Row> {
  readonly node: TreeNode;
  readonly level: number;
  readonly i: number;
  readonly size: number;
  readonly parent: TreeEntry<Row> | null;
  readonly rendered: Row[];
}
